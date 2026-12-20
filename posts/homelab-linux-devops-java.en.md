Running `mvn spring-boot:run` on a laptop and hitting `Ctrl+C` ten minutes later hides almost everything that goes wrong once a service stays up for days on a Linux server.

Keeping a small Linux homelab at home with Docker Compose, persistent volumes, and log rotation forces you to deal with real operational details early.

## JVM memory inside containers

Running Java in a container without explicit limits in Compose quickly becomes painful when several services share the same machine. Pairing `mem_limit` with `JAVA_TOOL_OPTIONS` keeps the JVM from fighting PostgreSQL and Redis for RAM:

```yaml
services:
  api:
    image: my-spring-app:latest
    mem_limit: 512m
    environment:
      JAVA_TOOL_OPTIONS: "-XX:MaxRAMPercentage=75.0"
      SPRING_PROFILES_ACTIVE: prod
```

Java 17+ respects container cgroups out of the box, and tuning `MaxRAMPercentage` alongside HikariCP's pool size makes an immediate difference on 4 GB or 8 GB hosts.

## Keeping config outside the image

When you need to change a port, database credential, or internal URL on your server, rebuilding a Docker image because of a hardcoded `application.properties` gets old fast.

Reading config from `.env` and environment variables (`SPRING_DATASOURCE_URL`, `MT_MOODLE_BASE_URL`, `CAM_ADDR`) keeps the same image across local dev and the server while only committing `.env.example`.

## State, logs, and restarts

Three things I check before leaving any service running 24/7:

- named volumes for databases and uploads (`/data`, `/var/lib/postgresql/data`) so `docker compose down && docker compose up -d` never drops state
- `restart: unless-stopped` paired with `json-file` log rotation (`max-size: "10m"`, `max-file: "3"`) so logs cannot silently fill the disk
- a basic `healthcheck` or status endpoint verifying the process actually responds rather than just binding a port

None of this requires a Kubernetes cluster. A single Linux box already exposes most of the day-to-day reality of operating backend services.
