In [RotaSegura](https://github.com/pvmarcon/RotaSegura), the bus monitor scans each student's QR badge and sends `POST /api/v1/validar-qr`. If PostgreSQL or RabbitMQ is unreachable at that moment, the request cannot fail and force the monitor to rescan students.

To avoid that coupling, the API never writes directly to PostgreSQL during the HTTP request.

## How the outbox flow works

When a scan hits the FastAPI backend:

1. The `HMAC-SHA256` signature on the token is verified.
2. Redis runs `SET qr_scan:{hash} NX EX 120` to prevent duplicate scans in a short window.
3. Live trip state (`live:trip:{trip}:boarded`) is updated in Redis so the parent view picks it up on the next poll.
4. The event is inserted into a local SQLite database (`offline_events.db`) stored in a shared Docker volume with status `pending`.

At that point, the HTTP response returns to the scanner.

In parallel, the `bus_worker` container polls `pending` rows, marks them `processing`, publishes to the durable `student_events` RabbitMQ queue with publisher confirms, and updates the row to `sent` (or `failed`). The worker also consumes the queue and writes the final row into PostgreSQL.

## Containers in `docker-compose.yml`

All 7 containers run on the same Compose network:

| Container | Image | Port | Role |
|---|---|---|---|
| `bus_app` | `python:3.12-slim` | `8000` | FastAPI backend and Jinja2 templates |
| `bus_worker` | `python:3.12-slim` | - | Drains SQLite outbox and consumes RabbitMQ |
| `bus_postgres` | `postgres:15-alpine` | `5433` | Core catalog and event history |
| `bus_rabbitmq` | `rabbitmq:3-management` | `5672`, `15672` | Durable `student_events` queue |
| `bus_redis` | `redis:7-alpine` | `6379` | Live state and anti-replay |
| `bus_grafana` | `grafana/grafana` | `3000` | SQL dashboards over event history |
| `bus_loki` | `grafana/loki` | `3100` | Container log aggregation |

## Provisioning Grafana without manual UI setup

Rather than recreating datasources and dashboards every time volumes are wiped, `application/grafana/provisioning/` is bind-mounted into `/etc/grafana/provisioning/`:

```yaml
providers:
  - name: default
    type: file
    options:
      path: /etc/grafana/provisioning/dashboards
```

`datasources/postgres.yml` points straight to `postgres:5432`, and the dashboard JSON is loaded on first boot.

## Trade-off to keep in mind

Sharing a SQLite file through a Docker volume works well when API and worker run on the same Linux host. Scaling the API horizontally across separate machines would require either a sidecar worker per host or moving the local buffer per node.
