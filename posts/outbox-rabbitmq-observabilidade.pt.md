No [RotaSegura](https://github.com/pvmarcon/RotaSegura), o monitor dentro do ônibus lê o crachá QR de cada aluno e envia um `POST /api/v1/validar-qr`. Se o PostgreSQL ou o RabbitMQ estiverem indisponíveis naquele segundo, a leitura não pode retornar erro e obrigar o monitor a escanear de novo.

Para evitar esse acoplamento, a API não grava diretamente no banco principal durante o request HTTP.

## Como funciona o fluxo da outbox

Quando o QR chega na API FastAPI:

1. A assinatura `HMAC-SHA256` do token é validada.
2. O Redis executa `SET qr_scan:{hash} NX EX 120` para bloquear leitura duplicada do mesmo crachá em sequência.
3. O estado ao vivo da viagem (`live:trip:{trip}:boarded`) é atualizado no Redis para o painel dos pais enxergar o embarque no próximo polling.
4. O evento é gravado em um arquivo SQLite local (`offline_events.db`) montado em volume Docker compartilhado com o worker, com status `pending`.

Com isso, a resposta HTTP já volta para o scanner.

A partir daí, o container `bus_worker` lê os registros `pending`, muda o estado para `processing`, publica na fila durável `student_events` do RabbitMQ com confirmação de entrega e marca como `sent` (ou `failed` se estourar tentativa). O mesmo worker consome a fila e persiste a linha definitiva na tabela `student_events` do PostgreSQL.

## Containers no `docker-compose.yml`

Todos os serviços sobem juntos na mesma rede interna do Compose:

| Container | Imagem | Porta | Função |
|---|---|---|---|
| `bus_app` | `python:3.12-slim` | `8000` | API FastAPI e páginas Jinja2 |
| `bus_worker` | `python:3.12-slim` | - | Lê a outbox SQLite, publica e consome RabbitMQ |
| `bus_postgres` | `postgres:15-alpine` | `5433` | Cadastro e histórico de eventos |
| `bus_rabbitmq` | `rabbitmq:3-management` | `5672`, `15672` | Fila durável `student_events` |
| `bus_redis` | `redis:7-alpine` | `6379` | Estado ao vivo e anti-replay |
| `bus_grafana` | `grafana/grafana` | `3000` | Dashboards SQL sobre o histórico |
| `bus_loki` | `grafana/loki` | `3100` | Agregação de logs dos containers |

## Provisionamento do Grafana sem clicar na UI

Em vez de criar datasource e painel manualmente toda vez que o volume é recriado, a pasta `application/grafana/provisioning/` é montada direto em `/etc/grafana/provisioning/`:

```yaml
providers:
  - name: default
    type: file
    options:
      path: /etc/grafana/provisioning/dashboards
```

O arquivo `datasources/postgres.yml` aponta direto para o serviço `postgres:5432`, e o JSON do dashboard sobe carregado assim que o container inicia.

## Limitação prática

Esse formato de outbox via volume compartilhado funciona bem com API e worker no mesmo host Docker. Se a API escalasse para múltiplos nós em máquinas diferentes, o SQLite local precisaria virar um banco embarcado por instância com worker sidecar ou um buffer dedicado por nó.
