Quando comecei o [cam](https://github.com/pvmarcon/cam) — um cliente 100% local para câmeras IP V360 Pro falando **UDP PPCS** direto na LAN — o objetivo era fugir de apps fechados dependentes de nuvem e rodar o serviço leve em qualquer servidor Linux ou Raspberry Pi.

## Por que `FROM scratch`?

Uma imagem baseada em Ubuntu ou Debian facilmente ultrapassa 100–300 MB e carrega dezenas de binários desnecessários (`bash`, `curl`, gerenciadores de pacote) que aumentam a superfície de ataque.

Como o daemon em Go faz o muxing de **H.264 → fMP4** nativamente (sem FFmpeg), basta compilar um binário estático e copiá-lo para uma imagem vazia:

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

O resultado é um container de **~10 MB**, com inicialização instantânea e consumo mínimo de memória.

## Descoberta UDP na LAN com Docker no Linux

Um detalhe importante em redes Linux containerizadas: a descoberta da câmera usa **broadcast UDP na porta `32108`**. No modo `bridge` padrão, pacotes broadcast da rede local não atravessam o NAT do container.

Em servidores Linux, `network_mode: host` resolve isso de forma direta e sem overhead de proxy, permitindo que o daemon descubra a câmera automaticamente na mesma sub-rede.

## Validando tudo em CI

No GitHub Actions, cada push executa testes com detector de corrida (`go test -v -race ./...`), valida o cross-compile estático e testa o `docker build` antes de gerar artefatos e releases.
