In field-oriented distributed systems, the network is unreliable — and the primary relational database rarely belongs on the synchronous critical path of an HTTP request.

In [RotaSegura](https://github.com/pvmarcon/RotaSegura), the core invariant was straightforward to state and strict to enforce: **no student boarding event may ever be lost**, even if the broker or database experiences transient failures.

## Decoupling writes with a local Outbox + RabbitMQ

Rather than tying the QR scan endpoint directly to PostgreSQL writes, the workflow is split into clear stages:

1. The API validates the **HMAC-SHA256** badge signature and performs anti-replay checks in **Redis**.
2. The event is persisted immediately to a local **SQLite Outbox** stored on a shared volume.
3. A dedicated worker reads `pending` batches, publishes them to the durable `student_events` **RabbitMQ** queue with publisher confirms, and consumes the queue to persist history in **PostgreSQL** and refresh live state.

> A practical rule for resilient backends: keep the synchronous request path minimal and delegate heavy convergence to idempotent workers.

## Observability provisioned as code

Running containers without visibility into queue depth, errors, or centralized logs means flying blind. The project's `docker-compose.yml` brings up **7 coordinated services** out of the box:

| Service | Architectural role |
|---|---|
| `bus_app` & `bus_worker` | FastAPI backend and async outbox worker |
| `bus_rabbitmq` | Durable `student_events` message queue |
| `bus_redis` | Live bus state and QR anti-replay |
| `bus_postgres` | Core entities and historical events |
| `bus_grafana` & `bus_loki` | YAML-provisioned dashboards and log aggregation |

```yaml
# Declarative Grafana provisioning eliminates manual setup across environments
providers:
  - name: default
    type: file
    options:
      path: /etc/grafana/provisioning/dashboards
```

## Key takeaway

Combining **software architecture fundamentals** (Outbox, idempotency, state separation) with **DevOps discipline** (reproducible Docker Compose stacks and observability-as-code) turns a local build into a production-minded system.
