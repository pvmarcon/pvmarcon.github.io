> "Perfection is achieved, not when there is nothing more to add, but when there is nothing left to take away." - Antoine de Saint-Exupéry

Muitas câmeras IP baratas vendidas no Brasil dependem de aplicativos fechados que exigem conta em nuvem, exibem anúncios antes do vídeo abrir e param de funcionar se o servidor do fabricante sair do ar. O [cam](https://github.com/pvmarcon/cam) nasceu para eliminar essa dependência em câmeras V360 Pro (`FH8616`), falando o protocolo **PPCS sobre UDP** direto na rede local.

Neste texto mostro como empacotei o daemon em Go dentro de uma imagem Docker `FROM scratch` de ~10 MB, por que a descoberta UDP exige atenção à rede do Docker no Linux e como a esteira no GitHub Actions valida testes, binário estático e imagem Docker a cada push.

## Sumário
- [O problema](#o-problema)
- [Arquitetura e pipeline](#arquitetura-e-pipeline)
- [Dockerfile multi-stage com FROM scratch](#dockerfile-multi-stage-com-from-scratch)
- [Descoberta UDP na LAN e hardening no Compose](#descoberta-udp-na-lan-e-hardening-no-compose)
- [Esteira de validação no GitHub Actions](#esteira-de-validacao-no-github-actions)
- [Trade-offs de usar FROM scratch](#trade-offs-de-usar-from-scratch)
- [Conclusão](#conclusao)

## O problema

A primeira abordagem comum ao lidar com câmeras IP em servidor doméstico é subir um container baseado em Debian ou Alpine com FFmpeg instalado para transcodificar o stream. Isso traz três inconvenientes imediatos:

1. **Peso e consumo de CPU:** imagens com FFmpeg e bibliotecas compartilhadas passam fácil de 150–300 MB e consomem CPU desnecessária apenas para remuxar H.264.
2. **Superfície de ataque desnecessária:** manter `sh`, `apt`/`apk` e dezenas de binários dentro de um container que só precisa falar UDP na LAN e servir HTTP aumenta o custo de manutenção.
3. **Rede isolada quebrando broadcast:** containers em rede `bridge` padrão ficam atrás de NAT e não recebem respostas de broadcast UDP na porta `32108`, impedindo a descoberta automática da câmera.

## Arquitetura e pipeline

Como o daemon (`daemon/`) implementa o muxer de **H.264 → fMP4** diretamente em Go (reproduzido via MSE no navegador) e o áudio bidirecional G.711A sem nenhuma dependência C, o runtime inteiro se resume a um único binário estático.

![Arquitetura do cam: câmera V360 Pro na LAN via PPCS UDP, daemon Go em container FROM scratch (~10 MB) e pipeline CI no GitHub Actions](./assets/diagrams/cam-arch.svg)

## Dockerfile multi-stage com `FROM scratch`

O arquivo `daemon/Dockerfile` separa completamente o ambiente de compilação do ambiente de execução:

```dockerfile
# syntax=docker/dockerfile:1

FROM golang:1.24-alpine AS builder
WORKDIR /src

COPY go.mod go.sum ./
RUN go mod download

COPY . .
RUN CGO_ENABLED=0 GOOS=linux go build -trimpath -ldflags="-s -w" -o /out/camd ./cmd/camd

FROM scratch
COPY --from=builder /etc/ssl/certs/ca-certificates.crt /etc/ssl/certs/
COPY --from=builder /out/camd /camd

ENV CAM_ADDR=":47831"
ENV CAM_DATA_DIR="/data"
EXPOSE 47831
VOLUME ["/data"]

USER 65532:65532
ENTRYPOINT ["/camd"]
```

Três decisões fazem diferença aqui:

- `CGO_ENABLED=0` força linkagem estática pura em Go, dispensando `glibc` ou `musl` no estágio final.
- `-trimpath -ldflags="-s -w"` remove caminhos locais do host e tabelas de símbolos/DWARF, deixando o executável em torno de **10 MB**.
- `USER 65532:65532` (UID/GID padrão `nonroot` do distroless) garante que o processo nunca rode como `root`, mesmo em uma imagem sem `/etc/passwd`.

## Descoberta UDP na LAN e hardening no Compose

Para a descoberta por broadcast UDP na porta `32108` funcionar em Linux (servidor doméstico ou Raspberry Pi), o `docker-compose.yml` combina `network_mode: host` com restrições rígidas de filesystem e recursos:

```yaml
services:
  camd:
    build:
      context: ./daemon
      dockerfile: Dockerfile
    container_name: camd
    restart: unless-stopped
    network_mode: host
    environment:
      CAM_ADDR: ":47831"
      CAM_DATA_DIR: "/data"
      CAM_RING_SEC: "30"
    volumes:
      - camd_data:/data
    read_only: true
    security_opt:
      - no-new-privileges:true
    mem_limit: 96m
    cpus: 0.5
```

Mesmo usando `network_mode: host`, o container roda com `read_only: true` (escrita liberada apenas no volume `/data`), `no-new-privileges:true`, teto de **96 MB de RAM** e **0.5 vCPU**. No Docker Desktop (Windows/macOS), como o daemon Docker roda dentro de uma VM, `network_mode: host` não expõe a placa Wi-Fi física da mesma forma — nesses sistemas, rodar o binário nativo direto é o caminho recomendado.

## Esteira de validação no GitHub Actions

O arquivo `.github/workflows/ci.yml` executa os testes concorrentes, gera o binário Linux estático e verifica o build Docker em todo push:

```yaml
- name: Run Go tests
  working-directory: daemon
  run: go test -v -race ./...

- name: Build static Linux binary
  working-directory: daemon
  run: CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -trimpath -ldflags="-s -w" -o camd-linux-amd64 ./cmd/camd

- name: Verify Docker image build
  run: docker build -t camd:ci ./daemon
```

Um segundo job no mesmo workflow compila e assina o app Android nativo em Kotlin (minificado com R8 para ~1.5 MB) e publica os artefatos nas Releases.

## Trade-offs de usar `FROM scratch`

Nem todo serviço deveria ir para `FROM scratch`:

- **Depuração dentro do container:** não existe `sh`, `ps`, `ss` nem `curl`. Se algo travar, você depende de logs em `stdout`, métricas HTTP e `docker logs` (ou containers efêmeros de debug).
- **Certificados e timezone:** qualquer chamada HTTPS exige copiar `ca-certificates.crt` do estágio `builder`, como feito no `Dockerfile` acima, e fuso horário exige embutir `tzdata` caso necessário.

## Conclusão

Para daemons de rede escritos em Go sem dependências C, `FROM scratch` combinado com usuário não-root, `read_only: true` e `mem_limit` baixo entrega uma imagem minúscula e previsível. A parte crítica não é só diminuir o tamanho em megabytes, mas automatizar testes com `-race` e a verificação do `docker build` no CI para evitar regressões silenciosas.
