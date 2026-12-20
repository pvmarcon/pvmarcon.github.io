> "Good judgment comes from experience, and experience comes from bad judgment." - Fred Brooks

Starting a Spring Boot app with `./mvnw spring-boot:run` on a laptop and hitting `Ctrl+C` ten minutes later hides almost every operational edge case. Once the same code has to stay up for weeks sharing 4 GB or 8 GB of RAM with PostgreSQL, Redis, and other containers on a Linux host, configuration details start mattering immediately.

In this post I collect the practical lessons from running **Java / Spring Boot** services alongside self-hosted tools (`cam`, `axis`, `MoodleTracker`) on a **Linux homelab** with Docker Compose.

## Table of Contents
- [The problem](#the-problem)
- [Linux host architecture](#linux-host-architecture)
- [JVM memory and HikariCP inside containers](#jvm-memory-and-hikaricp-inside-containers)
- [Multi-stage Dockerfile for Java 17 / Spring Boot](#multi-stage-dockerfile-for-java-17-spring-boot)
- [External config, volumes, and log rotation](#external-config-volumes-and-log-rotation)
- [Trade-offs of running a homelab](#trade-offs-of-running-a-homelab)
- [Conclusion](#conclusion)

## The problem

Moving a Java backend from a local IDE to a shared Linux server tends to expose four recurring failures:

1. **Silent OOMKills:** without aligning JVM heap limits to the container's `mem_limit`, native memory (metaspace, thread stacks, direct buffers) pushes RSS over the cgroup cap until the Linux kernel kills the process (`exit code 137`).
2. **Oversized connection pools:** multiple services sharing one PostgreSQL instance with large default pools quickly exhaust `max_connections`.
3. **Config baked into images:** hardcoding URLs, credentials, or ports inside `application.properties` forces an image rebuild for routine changes.
4. **Unbounded container logs:** leaving Docker's `json-file` driver unrotated silently fills root storage over months.

## Linux host architecture

On a single Linux host managed with `systemd` and `cgroups v2`, separating entry routing, application containers, persistent volumes, and log aggregation keeps operations predictable:

![Linux homelab architecture: reverse proxy entry, Spring Boot container with memory limits, and self-hosted Go/Python services backed by PostgreSQL, Redis, and Loki + Grafana](./assets/diagrams/homelab-arch.svg)

## JVM memory and HikariCP inside containers

Java 17+ honors container cgroups out of the box, but `MaxRAMPercentage` still needs headroom for metaspace, thread stacks, and off-heap memory. Inside a `512m` container, capping heap around 70% and keeping the HikariCP pool modest keeps memory flat:

```yaml
# application-prod.yml (Spring Boot)
spring:
  datasource:
    url: ${SPRING_DATASOURCE_URL}
    username: ${SPRING_DATASOURCE_USERNAME}
    password: ${SPRING_DATASOURCE_PASSWORD}
    hikari:
      maximum-pool-size: 10
      minimum-idle: 2
      connection-timeout: 5000

management:
  endpoints:
    web:
      exposure:
        include: health,info
```

In `docker-compose.yml`, JVM flags are injected via `JAVA_TOOL_OPTIONS` without touching the container `ENTRYPOINT`:

```yaml
services:
  api:
    build: .
    container_name: spring_api
    restart: unless-stopped
    mem_limit: 512m
    cpus: 1.0
    env_file:
      - .env
    environment:
      SPRING_PROFILES_ACTIVE: prod
      JAVA_TOOL_OPTIONS: "-XX:MaxRAMPercentage=70.0 -XX:+UseSerialGC"
    healthcheck:
      test: ["CMD-SHELL", "wget -qO- http://127.0.0.1:8080/actuator/health | grep -q UP"]
      interval: 30s
      timeout: 5s
      retries: 3
    logging:
      driver: json-file
      options:
        max-size: "10m"
        max-file: "3"
```

On low-core hosts with 512 MB per container, measuring `-XX:+UseSerialGC` vs `-XX:+UseG1GC` directly with `docker stats` under load makes memory trade-offs concrete.

## Multi-stage Dockerfile for Java 17 / Spring Boot

To keep the full JDK and Maven repository cache out of the runtime image, a two-stage build compiles with `./mvnw` first and runs on a slim JRE as a non-root user:

```dockerfile
FROM eclipse-temurin:17-jdk-alpine AS builder
WORKDIR /app
COPY .mvn/ .mvn/
COPY mvnw pom.xml ./
RUN ./mvnw dependency:go-offline -B
COPY src ./src
RUN ./mvnw package -DskipTests -B

FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
RUN addgroup -S app && adduser -S app -G app
COPY --from=builder /app/target/*.jar app.jar
USER app
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
```

Copying `pom.xml` and running `dependency:go-offline` before `COPY src` preserves Docker layer caching so code edits do not re-download Maven dependencies.

## External config, volumes, and log rotation

Three habits eliminate most day-to-day operational friction:

- **Explicit environment contracts:** every repository commits `.env.example` and ignores `.env`. The exact same image runs locally and on the Linux host.
- **Predictable named volumes:** PostgreSQL data, SQLite WAL files (`/data`), and uploads stay outside container writable layers so scheduled `pg_dump` backups via cron or `systemd timer` stay straightforward.
- **Bounded log files:** a shared YAML anchor (`x-logging`) setting `max-size: "10m"` and `max-file: "3"` across every service prevents runaway logs from exhausting disk space.

## Trade-offs of running a homelab

A single Linux box at home is cheap and simple to reason about, with obvious limits: there is no physical high availability (a power cut or drive failure stops everything until restored from backup) and OS upgrades take manual maintenance windows. In exchange, feedback is immediate and experimenting with networking, memory limits, and telemetry costs almost nothing.

## Conclusion

Operating a Linux homelab directly improves how you design Java backend services. Memory ceilings, database pools, healthchecks, multi-stage Dockerfiles, and bounded logs stop being abstract checklist items and become concrete tools for keeping services running unattended.
