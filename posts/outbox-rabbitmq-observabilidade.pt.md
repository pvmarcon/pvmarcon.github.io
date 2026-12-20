> "Everything fails, all the time." - Werner Vogels

Quando uma aplicação web roda apenas no navegador do desenvolvedor, gravar direto no banco relacional dentro do endpoint HTTP parece suficiente. O cenário muda quando a rede oscila, há picos de leitura em sequência e cada evento registrado tem valor operacional imediato.

Neste artigo vou detalhar como estruturei o fluxo de persistência e observabilidade no [RotaSegura](https://github.com/pvmarcon/RotaSegura), combinando **SQLite em modo WAL como Outbox local**, **RabbitMQ**, **Redis**, **PostgreSQL** e **Grafana + Loki** rodando juntos no Docker Compose.

## Sumário
- [O problema](#o-problema)
- [Arquitetura adotada](#arquitetura-adotada)
- [Implementação da Outbox em SQLite](#implementacao-da-outbox-em-sqlite)
- [Worker: publicação no RabbitMQ e consumo](#worker-publicacao-no-rabbitmq-e-consumo)
- [Observabilidade provisionada como código](#observabilidade-provisionada-como-codigo)
- [Trade-offs e limites](#trade-offs-e-limites)
- [Conclusão](#conclusao)

## O problema

No RotaSegura, o monitor dentro do ônibus escolar lê o crachá QR de cada aluno no momento do embarque e envia um `POST /api/v1/validar-qr`. Ao mesmo tempo, os responsáveis acompanham o status dos filhos em tempo real pelo celular, e a operação precisa de histórico consolidado no PostgreSQL para auditoria e gráficos no Grafana.

Se o endpoint `/validar-qr` escrevesse direto no PostgreSQL e publicasse de forma síncrona na fila durante a requisição HTTP, três problemas apareceriam rápido:

1. **Perda de eventos sob instabilidade:** qualquer reinício do broker ou queda momentânea do banco principal devolve HTTP 500 para o monitor, que precisa reescanear o crachá com a fila de alunos andando.
2. **Leituras duplicadas:** sem controle rápido de idempotência, duas leituras acidentais do mesmo QR em 2 segundos geram embarques duplicados.
3. **Latência acoplada:** a tela do monitor fica refém do tempo de resposta do componente mais lento da cadeia.

## Arquitetura adotada

A solução foi separar o caminho crítico síncrono (responder ao scanner e atualizar o estado ao vivo) do caminho assíncrono (fila durável e gravação histórica no PostgreSQL).

![Diagrama de arquitetura do RotaSegura: FastAPI grava no Redis e na Outbox SQLite; worker sincroniza via RabbitMQ para o PostgreSQL, lido pelo Grafana e Loki](./assets/diagrams/rotasegura-arch.svg)

Os sete containers sobem na mesma rede interna do Docker Compose:

| Container | Imagem | Porta | Responsabilidade |
|---|---|---|---|
| `bus_app` | `python:3.12-slim` | `8000` | API FastAPI, validação HMAC-SHA256 e páginas |
| `bus_worker` | `python:3.12-slim` | - | Drena a Outbox SQLite, publica e consome RabbitMQ |
| `bus_postgres` | `postgres:15-alpine` | `5433` | Cadastro (escolas, ônibus, alunos) e histórico |
| `bus_rabbitmq` | `rabbitmq:3-management` | `5672`, `15672` | Fila durável `student_events` |
| `bus_redis` | `redis:7-alpine` | `6379` | Estado ao vivo da viagem e anti-replay de QR |
| `bus_grafana` | `grafana/grafana` | `3000` | Dashboards SQL provisionados via YAML |
| `bus_loki` | `grafana/loki` | `3100` | Agregação de logs dos containers |

Quando o QR chega na API:

1. A assinatura `HMAC-SHA256` e a validade do token são verificadas em memória.
2. O Redis executa `SET qr_scan:{hash} NX EX 120` — se a chave já existir nos últimos 120 segundos, a leitura duplicada é rejeitada sem tocar no disco.
3. O estado ao vivo da viagem (`live:trip:{trip}:boarded`) é gravado no Redis para leitura barata pelas telas dos pais.
4. O evento é inserido na tabela `offline_events` do SQLite local (volume `offline_data` compartilhado com o worker) com status `pending`, e a API responde imediatamente.

## Implementação da Outbox em SQLite

Para permitir leituras e escritas concorrentes entre a API (`bus_app`) e o worker (`bus_worker`) sem travar em `database is locked`, a conexão do SQLite ativa `PRAGMA journal_mode=WAL` e `busy_timeout=30000` em `application/local_store.py`:

```python
def _connect(database_path: str) -> sqlite3.Connection:
    Path(database_path).parent.mkdir(parents=True, exist_ok=True)
    connection = sqlite3.connect(database_path, timeout=30)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA journal_mode=WAL")
    connection.execute("PRAGMA busy_timeout=30000")
    return connection
```

A tabela da Outbox controla explicitamente o ciclo de vida de cada evento (`pending`, `processing`, `sent`, `failed`) e um índice composto acelera a busca do próximo lote pronto para envio:

```sql
CREATE TABLE IF NOT EXISTS offline_events (
    id TEXT PRIMARY KEY,
    payload TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'processing', 'sent', 'failed')),
    attempts INTEGER NOT NULL DEFAULT 0,
    created_at REAL NOT NULL,
    updated_at REAL NOT NULL,
    next_attempt_at REAL NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_offline_events_ready
    ON offline_events(status, next_attempt_at, created_at);
```

Um detalhe importante no `claim_batch()`: antes de selecionar registros `pending`, ele recupera eventos presos em `processing` cujo `updated_at` passou do timeout (`OFFLINE_PROCESSING_TIMEOUT_SECONDS`). Se o container do worker cair no meio de um lote, nenhum evento fica órfão para sempre.

## Worker: publicação no RabbitMQ e consumo

O `bus_worker` (`application/worker.py`) busca lotes da Outbox e publica na fila `student_events` com `delivery_mode=2` (mensagens persistentes em disco no broker):

```python
def publish_local_batch(channel) -> int:
    events = claim_batch(
        SQLITE_PATH,
        OFFLINE_BATCH_SIZE,
        OFFLINE_PROCESSING_TIMEOUT_SECONDS,
    )
    if not events:
        return 0

    for event in events:
        channel.basic_publish(
            exchange="",
            routing_key="student_events",
            body=json.dumps(event).encode("utf-8"),
            properties=pika.BasicProperties(delivery_mode=2),
        )
        mark_sent(SQLITE_PATH, event["event_id"])
    return len(events)
```

Do lado consumidor, cada mensagem retirada da fila é gravada na tabela `student_events` do PostgreSQL com índice em `created_at`, alimentando o histórico consultado pelos painéis.

## Observabilidade provisionada como código

Criar datasource e painel clicando na interface do Grafana funciona uma vez, mas quebra assim que alguém sobe o ambiente do zero com `docker compose up`. Por isso, `application/grafana/provisioning/` é montado em `/etc/grafana/provisioning/`:

```yaml
# application/grafana/provisioning/dashboards/default.yml
apiVersion: 1
providers:
  - name: default
    type: file
    options:
      path: /etc/grafana/provisioning/dashboards
```

O datasource aponta para o hostname interno `postgres:5432`, o JSON do painel (`smart-city.json`) já entra carregado na inicialização e os logs dos containers seguem com driver `json-file` limitado a `max-size: "10m"` e `max-file: "3"`, além do `bus_loki` na porta `3100`.

## Trade-offs e limites

Esse desenho resolve bem cenários de instância única ou borda local, mas tem limites claros:

- **Volume compartilhado:** API e worker dividindo o mesmo arquivo SQLite só funcionam no mesmo host Docker. Para escalar a API em múltiplos nós físicos, a outbox precisaria ficar em um volume/sidecar isolado por nó ou migrar para o mesmo banco transacional da instância.
- **Entrega at-least-once:** se o worker publicar no RabbitMQ e cair antes do `mark_sent()`, a mensagem pode ser reenviada. O consumidor precisa tratar o `event_id` de forma idempotente para evitar duplicata no PostgreSQL.

## Conclusão

Separar o registro local (SQLite WAL), o estado efêmero de leitura rápida (Redis) e a consolidação assíncrona (RabbitMQ + PostgreSQL) deixou o caminho de escrita do RotaSegura previsível mesmo quando serviços secundários oscilam. Provisionar Grafana e Loki junto no mesmo `docker-compose.yml` fecha o ciclo: o ambiente sobe completo com um comando e já nasce observável.
