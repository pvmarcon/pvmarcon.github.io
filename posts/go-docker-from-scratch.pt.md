O [cam](https://github.com/pvmarcon/cam) nasceu para substituir o app oficial de câmeras V360 Pro (`FH8616`), que exige conta em nuvem e enche a tela de anúncios. O daemon em Go conversa direto com a câmera via protocolo PPCS sobre UDP na rede local, faz mux de H.264 para fMP4 no próprio código (sem FFmpeg) e entrega o stream para o navegador via MSE.

Como não há dependência de bibliotecas C nem de utilitários de shell em runtime, o container final não precisa de sistema operacional dentro.

## Build estático e imagem `FROM scratch`

O `Dockerfile` usa dois estágios: compila o binário estático no primeiro com `CGO_ENABLED=0` e copia apenas o executável para o segundo.

```dockerfile
FROM golang:1.24-alpine AS builder
WORKDIR /src
COPY . .
RUN CGO_ENABLED=0 GOOS=linux GOARCH=amd64 \
    go build -trimpath -ldflags="-s -w" -o /camd ./cmd/camd

FROM scratch
COPY --from=builder /camd /camd
EXPOSE 47831
ENTRYPOINT ["/camd"]
```

As flags `-trimpath` e `-ldflags="-s -w"` removem tabela de símbolos e debug info, deixando a imagem final em torno de **10 MB**. O lado chato de `FROM scratch` é que você perde `sh` e `curl` para depurar com `docker exec`, então logs em `stdout` e endpoints simples de status precisam bastar.

## Broadcast UDP na LAN e `network_mode: host`

Para descobrir a câmera sem fixar IP manual, o daemon manda broadcast UDP na porta `32108`. Em modo `bridge` padrão do Docker, o container fica atrás de NAT em outra sub-rede e o broadcast não alcança os dispositivos da Wi-Fi.

Em servidores Linux (ou Raspberry Pi), colocar `network_mode: host` no `docker-compose.yml` resolve o problema direto. No Docker Desktop (Windows/macOS), como o Docker roda dentro de uma VM, esse recurso não expõe a interface física da mesma forma, então nesses casos vale mais rodar o binário nativo.

## Verificação no GitHub Actions

O workflow em `.github/workflows/ci.yml` roda em todo push:

```bash
go test -v -race ./...
CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -trimpath -ldflags="-s -w" -o camd-linux-amd64 ./cmd/camd
docker build -t camd:ci ./daemon
```

Se os testes com `-race`, o build estático ou o `docker build` quebrarem, o artefato não sobe.
