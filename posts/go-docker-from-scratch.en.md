When I started building [cam](https://github.com/pvmarcon/cam) — a 100% local client for V360 Pro IP cameras speaking **PPCS UDP** directly over the LAN — the goal was to eliminate cloud-dependent mobile bloat and run a lean daemon on any Linux box or Raspberry Pi.

## Why `FROM scratch`?

A general-purpose Ubuntu or Debian base image easily exceeds 100–300 MB and ships dozens of unnecessary binaries (`bash`, `curl`, package managers) that widen the attack surface.

Because the Go daemon handles **H.264 → fMP4** muxing in pure Go (zero FFmpeg), we can compile a single static binary and drop it into an empty image:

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

The final container sits around **~10 MB**, boots almost instantaneously, and barely touches RAM.

## LAN UDP discovery in Linux containers

One subtle detail in Linux container networking: camera discovery relies on **UDP broadcast on port `32108`**. Under Docker's default `bridge` network, LAN broadcast packets do not traverse container NAT.

On Linux hosts, `network_mode: host` cleanly solves this with zero proxy overhead, allowing the daemon to discover cameras automatically on the local subnet.

## Verifying everything in CI

On every push, GitHub Actions runs race-detector tests (`go test -v -race ./...`), cross-compiles the static Linux binary, and verifies the Docker image build before publishing artifacts.
