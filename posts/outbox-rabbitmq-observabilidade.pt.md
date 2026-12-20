Em sistemas distribuídos voltados para operação em campo, a rede não é confiável — e o banco principal nem sempre precisa estar no caminho crítico da requisição HTTP.

No [RotaSegura](https://github.com/pvmarcon/RotaSegura), o requisito central era simples de enunciar e exigente de garantir: **nenhum embarque ou desembarque de aluno pode se perder**, mesmo sob instabilidade entre a API, a fila e o banco relacional.

## O fluxo com Outbox local + RabbitMQ

Em vez de acoplar a resposta HTTP da leitura de crachá QR diretamente à escrita no PostgreSQL, o fluxo foi quebrado em etapas desacopladas:

1. A API valida a assinatura **HMAC-SHA256** do crachá e verifica anti-replay no **Redis**.
2. O evento é gravado imediatamente em uma tabela **Outbox local (SQLite)** em volume compartilhado.
3. Um worker dedicado lê lotes `pending`, publica na fila durável `student_events` do **RabbitMQ** com confirmação e consome a fila para persistir no **PostgreSQL** e atualizar o cache ao vivo.

> A regra de ouro de sistemas resilientes: responda rápido usando o mínimo de dependências síncronas e deixe a convergência pesada para workers idempotentes.

## Observabilidade provisionada como código

Subir serviços sem enxergar latência, fila acumulada ou logs centralizados é operar no escuro. No `docker-compose.yml`, os **7 containers** já sobem integrados:

| Serviço | Papel na arquitetura |
|---|---|
| `bus_app` & `bus_worker` | API FastAPI e consumidor assíncrono da outbox |
| `bus_rabbitmq` | Fila durável `student_events` |
| `bus_redis` | Estado em tempo real e anti-replay |
| `bus_postgres` | Cadastro e histórico consolidado |
| `bus_grafana` & `bus_loki` | Dashboards provisionados via YAML e agregação de logs |

```yaml
# Provisionamento declarativo no Grafana evita configuração manual em cada ambiente
providers:
  - name: default
    type: file
    options:
      path: /etc/grafana/provisioning/dashboards
```

## O que levo desse desenho

Misturar **padrões clássicos de arquitetura de software** (Outbox, idempotência, cache write-through) com **práticas de DevOps** (Docker Compose reproduzível e observabilidade como código) transforma um protótipo local em um sistema muito mais próximo do mundo real.
