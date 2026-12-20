Subir um projeto localmente com `mvn spring-boot:run` e encerrar com `Ctrl+C` esconde quase tudo o que dá problema quando o código fica rodando dias seguidos em um servidor Linux.

Manter um homelab simples em casa (uma máquina Linux com Docker Compose, volumes e logs) obriga a lidar com detalhes que normalmente ficam só no papel.

## Memória da JVM dentro de container

Java em container sem limite explícito no Compose costuma surpreender quando você roda vários serviços na mesma máquina. Definir `mem_limit` no container junto com `JAVA_TOOL_OPTIONS` evita que a JVM dispute RAM com PostgreSQL e Redis:

```yaml
services:
  api:
    image: my-spring-app:latest
    mem_limit: 512m
    environment:
      JAVA_TOOL_OPTIONS: "-XX:MaxRAMPercentage=75.0"
      SPRING_PROFILES_ACTIVE: prod
```

A partir do Java 17, a JVM respeita os cgroups do container por padrão, mas ajustar `MaxRAMPercentage` e tamanho de pool do HikariCP faz diferença imediata em máquinas com 4 GB ou 8 GB de RAM.

## Configuração fora da imagem

Quando você precisa atualizar uma porta, credencial de banco ou URL interna no homelab, reconstruir a imagem Docker por causa de um `application.properties` fixo irrita rápido.

Passar tudo por `.env` + variáveis de ambiente (`SPRING_DATASOURCE_URL`, `MT_MOODLE_BASE_URL`, `CAM_ADDR`) permite manter a mesma imagem entre dev e servidor e versionar apenas um `.env.example`.

## Persistência, logs e reinício

Três pontos que sempre checo antes de deixar qualquer serviço ligado 24/7:

- volumes nomeados para banco e uploads (`/data`, `/var/lib/postgresql/data`) para poder rodar `docker compose down && docker compose up -d` sem perder estado
- política `restart: unless-stopped` combinada com rotação de log no driver `json-file` (`max-size: "10m"`, `max-file: "3"`) para o disco não encher silenciosamente
- um `healthcheck` real ou endpoint simples que diga se o processo não só abriu a porta, mas respondeu sem travar

Nada disso exige cluster Kubernetes. Um único servidor Linux já ensina boa parte da rotina real de operação.
