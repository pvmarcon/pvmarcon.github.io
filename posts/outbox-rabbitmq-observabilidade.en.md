> "Everything fails, all the time." - Werner Vogels

When an application only runs on a developer laptop, writing straight to the primary relational database inside an HTTP handler looks fine. That assumption breaks quickly once the network is unreliable, requests arrive in bursts, and every captured event matters operationally.

In this post I walk through the persistence and observability architecture I built for [RotaSegura](https://github.com/pvmarcon/RotaSegura), combining a **local SQLite WAL outbox**, **RabbitMQ**, **Redis**, **PostgreSQL**, and **Grafana + Loki** orchestrated with Docker Compose.

## Table of Contents
- [The problem](#the-problem)
- [Architecture overview](#architecture-overview)
- [Implementing the SQLite outbox](#implementing-the-sqlite-outbox)
- [Worker publishing and consuming via RabbitMQ](#worker-publishing-and-consuming-via-rabbitmq)
- [Observability provisioned as code](#observability-provisioned-as-code)
- [Trade-offs and limits](#trade-offs-and-limits)
- [Conclusion](#conclusion)

## The problem

In RotaSegura, a monitor inside a school bus scans each student's QR badge and sends `POST /api/v1/validar-qr`. At the same time, parents follow live trip updates on their phones and operators need durable history in PostgreSQL for dashboards in Grafana.

Writing synchronously to PostgreSQL and publishing straight to a message broker inside `/validar-qr` introduces three immediate failure modes:

1. **Dropped events during hiccups:** a broker restart or short database blip returns HTTP 500 to the scanner while students are boarding.
2. **Duplicate scans:** without fast idempotency checks, scanning the same badge twice within two seconds creates duplicate boarding entries.
3. **Coupled tail latency:** scanner responsiveness becomes bounded by the slowest downstream component.

## Architecture overview

The design splits the synchronous critical path (validating the badge and updating live state) from the asynchronous convergence path (durable queueing and relational history).

![RotaSegura architecture diagram: FastAPI writes to Redis and the SQLite outbox; worker drains via RabbitMQ into PostgreSQL, monitored by Grafana and Loki](./assets/diagrams/rotasegura-arch.svg)

All seven containers start on a single Docker Compose network:

| Container | Image | Port | Responsibility |
|---|---|---|---|
| `bus_app` | `python:3.12-slim` | `8000` | FastAPI backend, HMAC-SHA256 validation, templates |
| `bus_worker` | `python:3.12-slim` | - | Drains SQLite outbox, publishes & consumes RabbitMQ |
| `bus_postgres` | `postgres:15-alpine` | `5433` | Core catalog (schools, buses, students) and history |
| `bus_rabbitmq` | `rabbitmq:3-management` | `5672`, `15672` | Durable `student_events` queue |
| `bus_redis` | `redis:7-alpine` | `6379` | Live trip state and QR anti-replay |
| `bus_grafana` | `grafana/grafana` | `3000` | SQL dashboards provisioned via YAML |
| `bus_loki` | `grafana/loki` | `3100` | Container log aggregation |

When a scan hits the API:

1. The `HMAC-SHA256` token signature and expiration are checked in memory.
2. Redis runs `SET qr_scan:{hash} NX EX 120` — if the badge was already scanned within 120 seconds, the duplicate is rejected immediately.
3. Live trip state (`live:trip:{trip}:boarded`) is updated in Redis so parent polling stays cheap.
4. The event is inserted into the local SQLite `offline_events` table (on the shared `offline_data` volume) with status `pending`, and the HTTP response returns.

## Implementing the SQLite outbox

To allow concurrent reads and writes between `bus_app` and `bus_worker` without hitting `database is locked`, every SQLite connection enables WAL mode and a 30-second busy timeout in `application/local_store.py`:

```python
def _connect(database_path: str) -> sqlite3.Connection:
    Path(database_path).parent.mkdir(parents=True, exist_ok=True)
    connection = sqlite3.connect(database_path, timeout=30)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA journal_mode=WAL")
    connection.execute("PRAGMA busy_timeout=30000")
    return connection
```

The table explicitly tracks each row's state machine (`pending`, `processing`, `sent`, `failed`) with a composite index covering the worker's polling query:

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

One important detail inside `claim_batch()`: before picking `pending` rows, it resets any rows stuck in `processing` whose `updated_at` is older than `OFFLINE_PROCESSING_TIMEOUT_SECONDS`. If the worker crashes mid-batch, events automatically become claimable again.

## Worker publishing and consuming via RabbitMQ

`bus_worker` (`application/worker.py`) pulls batches from SQLite and publishes them to `student_events` with `delivery_mode=2` so RabbitMQ persists messages to disk:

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

On the consumer side, each delivered message is written into PostgreSQL's `student_events` table indexed by `created_at`, backing historical reporting and Grafana queries.

## Observability provisioned as code

Clicking through the Grafana UI to configure datasources and dashboards breaks the moment someone runs `docker compose up` on a fresh machine. Instead, `application/grafana/provisioning/` is mounted directly at `/etc/grafana/provisioning/`:

```yaml
# application/grafana/provisioning/dashboards/default.yml
apiVersion: 1
providers:
  - name: default
    type: file
    options:
      path: /etc/grafana/provisioning/dashboards
```

The PostgreSQL datasource points to `postgres:5432` on the internal network, `smart-city.json` loads automatically on boot, and every container caps Docker `json-file` logs (`max-size: "10m"`, `max-file: "3"`) alongside Loki on port `3100`.

## Trade-offs and limits

This layout works well for single-host and edge setups, with two clear boundaries:

- **Shared volume locality:** sharing a SQLite file between API and worker only holds on a single Docker host. Horizontal scaling across machines requires either one sidecar worker per host or switching the outbox to the service's own transactional database.
- **At-least-once delivery:** if the worker crashes after `basic_publish` and before `mark_sent()`, the event will be published again. Downstream consumers must handle `event_id` idempotently to avoid duplicate rows in PostgreSQL.

## Conclusion

Separating local durable buffering (SQLite WAL), fast ephemeral state (Redis), and asynchronous persistence (RabbitMQ + PostgreSQL) keeps RotaSegura's write path predictable even when downstream containers restart. Provisioning Grafana and Loki inside the same Compose stack ensures the system starts observable with a single command.
