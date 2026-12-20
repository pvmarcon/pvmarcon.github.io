> "Good judgment comes from experience, and experience comes from bad judgment." - Fred Brooks

Rodar uma aplicação Spring Boot com `./mvnw spring-boot:run` no notebook e derrubar o processo dez minutos depois esconde quase todos os problemas de operação. Quando o mesmo código precisa ficar de pé semanas seguidas dividindo 4 GB ou 8 GB de RAM com PostgreSQL, Redis e outros containers em um servidor Linux, cada detalhe de configuração passa a cobrar a conta.

Neste artigo reúno os ajustes práticos que aprendi mantendo aplicações **Java / Spring Boot** e ferramentas self-hosted (`cam`, `axis`, `MoodleTracker`) rodando em um **homelab Linux** com Docker Compose.

## Sumário
- [O problema](#o-problema)
- [Arquitetura do nó Linux](#arquitetura-do-no-linux)
- [Memória da JVM e HikariCP dentro de containers](#memoria-da-jvm-e-hikaricp-dentro-de-containers)
- [Dockerfile multi-stage para Java 17 / Spring Boot](#dockerfile-multi-stage-para-java-17-spring-boot)
- [Configuração externa, volumes e rotação de logs](#configuracao-externa-volumes-e-rotacao-de-logs)
- [Trade-offs de operar um homelab](#trade-offs-de-operar-um-homelab)
- [Conclusão](#conclusao)

## O problema

Ao mover um backend Java do ambiente local para um servidor Linux compartilhado com outros containers, quatro falhas aparecem com frequência:

1. **OOMKill silencioso:** sem limite de heap alinhado ao `mem_limit` do cgroup, a JVM cresce junto com a memória nativa (metaspace, threads, buffers) até o kernel Linux derrubar o processo (`exit code 137`).
2. **Pool de conexões superdimensionado:** vários serviços apontando para o mesmo PostgreSQL com pools altos esgotam `max_connections` rapidamente.
3. **Configuração presa na imagem:** embutir URLs, credenciais ou portas dentro do `application.properties` obriga a reconstruir a imagem para qualquer ajuste simples.
4. **Disco lotado por logs:** deixar o driver padrão `json-file` do Docker sem rotação consome gigabytes ao longo dos meses.

## Arquitetura do nó Linux

Em um único host Linux com `systemd` e `cgroups v2`, organizar os serviços por responsabilidade evita acoplamento entre proxy de entrada, aplicações, persistência e telemetria:

![Arquitetura de homelab Linux: reverse proxy na entrada, container Spring Boot com limite de RAM e serviços Go/Python conectados a PostgreSQL, Redis e stack Loki + Grafana](./assets/diagrams/homelab-arch.svg)

## Memória da JVM e HikariCP dentro de containers

Desde o Java 17, a JVM lê corretamente os limites de `cgroups` do container, mas `MaxRAMPercentage` sozinho não cobre tudo — o teto precisa deixar folga para metaspace, stacks de threads e buffers fora do heap. Em um container com `mem_limit: 512m`, reservar ~70–75% para heap e enxugar o pool JDBC do HikariCP mantém o consumo estável:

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

No `docker-compose.yml`, a JVM recebe os parâmetros via `JAVA_TOOL_OPTIONS` sem precisar alterar o `ENTRYPOINT`:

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

Em máquinas com poucos núcleos e 512 MB por container, `-XX:+UseSerialGC` ou `-XX:+UseG1GC` (avaliando pausa vs footprint) pode ser medido direto com `docker stats` sob carga real.

## Dockerfile multi-stage para Java 17 / Spring Boot

Para não carregar o JDK inteiro nem o cache do Maven na imagem final, o build multi-stage compila com `./mvnw` no primeiro estágio e roda apenas o JRE enxuto com usuário não-root no segundo:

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

Separar `COPY pom.xml` e `dependency:go-offline` antes de `COPY src` aproveita o cache de camadas do Docker: alterar uma classe Java não baixa todas as dependências do Maven de novo.

## Configuração externa, volumes e rotação de logs

Três hábitos que cortam a maioria das dores de cabeça no dia a dia:

- **Contrato de ambiente explícito:** todo repositório mantém um `.env.example` documentado e `.env` no `.gitignore`. A mesma imagem roda local e no servidor.
- **Volumes nomeados previsíveis:** bancos (`postgres_data`), SQLite WAL (`/data`) e uploads ficam fora da camada gravável do container, facilitando `pg_dump` agendado via cron ou `systemd timer`.
- **Logs com teto definido:** `max-size: "10m"` e `max-file: "3"` em âncora YAML (`x-logging`) aplicada a todos os serviços garante que nenhum container derrube o disco por log infinito.

## Trade-offs de operar um homelab

Manter um único servidor Linux em casa é simples e barato, mas tem limites conhecidos: não há alta disponibilidade física (queda de energia ou disco para tudo até restaurar backup) e atualizações de sistema operacional exigem janelas manuais. Por outro lado, o feedback é imediato e o custo de experimentar mudanças de rede, memória e observabilidade é praticamente zero.

## Conclusão

Operar um homelab Linux muda a forma como você escreve código backend em Java. Limites de RAM, pools de banco, healthchecks, builds multi-stage e logs estruturados deixam de ser tópicos abstratos e viram pré-requisitos concretos para manter qualquer serviço estável sem intervenção manual.
