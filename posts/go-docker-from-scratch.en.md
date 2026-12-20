> "Perfection is achieved, not when there is nothing more to add, but when there is nothing left to take away." - Antoine de Saint-Exupéry

Many low-cost IP cameras rely on closed mobile apps that require cloud accounts, inject ads before video loads, and break if the vendor shuts down its servers. [cam](https://github.com/pvmarcon/cam) started as a clean replacement for V360 Pro (`FH8616`) cameras by speaking **PPCS over UDP** directly on the local network.

In this post I go over how the Go daemon is packaged into a ~10 MB `FROM scratch` Docker image, why LAN UDP discovery needs explicit networking choices on Linux, and how GitHub Actions verifies race tests, static binaries, and Docker builds on every push.

## Table of Contents
- [The problem](#the-problem)
- [Architecture and CI flow](#architecture-and-ci-flow)
- [Multi-stage Dockerfile with FROM scratch](#multi-stage-dockerfile-with-from-scratch)
- [LAN UDP discovery and Compose hardening](#lan-udp-discovery-and-compose-hardening)
- [GitHub Actions CI pipeline](#github-actions-ci-pipeline)
- [Trade-offs of FROM scratch](#trade-offs-of-from-scratch)
- [Conclusion](#conclusion)

## The problem

The default approach for home IP camera bridges is spinning up a Debian or Alpine container with FFmpeg installed to transcode streams. That brings three immediate downsides:

1. **Image bloat and CPU overhead:** images bundling FFmpeg and shared libraries easily hit 150–300 MB and burn CPU just to remux H.264 frames.
2. **Unnecessary attack surface:** shipping `sh`, package managers, and dozens of utilities inside a container that only needs UDP on the LAN and an HTTP port adds maintenance noise.
3. **NAT breaking LAN broadcast:** Docker's default `bridge` network puts containers behind NAT on a separate subnet, blocking UDP broadcast discovery on port `32108`.

## Architecture and CI flow

Because `daemon/` implements the **H.264 → fMP4** muxer in pure Go (played in browsers via MSE) plus two-way G.711A audio with zero C dependencies, the entire runtime collapses into a single static binary.

![cam architecture: V360 Pro camera on LAN via PPCS UDP, Go daemon in FROM scratch container (~10 MB), and GitHub Actions CI pipeline](./assets/diagrams/cam-arch.svg)

## Multi-stage Dockerfile with `FROM scratch`

`daemon/Dockerfile` keeps build tooling strictly out of the final image:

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

Three details do the heavy lifting:

- `CGO_ENABLED=0` produces a pure static Go binary with no `glibc` or `musl` runtime dependency.
- `-trimpath -ldflags="-s -w"` strips host file paths and DWARF symbol tables, landing the final image around **10 MB**.
- `USER 65532:65532` (the standard distroless non-root UID/GID) ensures the process never runs as `root`, even without `/etc/passwd`.

## LAN UDP discovery and Compose hardening

For UDP broadcast discovery on port `32108` to work on a Linux host or Raspberry Pi, `docker-compose.yml` pairs `network_mode: host` with tight filesystem and resource caps:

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

Even with host networking enabled, the container stays locked down with `read_only: true` (writes restricted to `/data`), `no-new-privileges:true`, a **96 MB RAM ceiling**, and **0.5 vCPU**. On Docker Desktop (Windows/macOS), Docker runs inside a VM so host mode does not bind directly to the Wi-Fi NIC; running the native Go binary is the better fit there.

## GitHub Actions CI pipeline

`.github/workflows/ci.yml` runs race-detector tests, builds the static Linux binary, and verifies the Docker image on every push:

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

A second job in the same workflow builds and signs the native Kotlin Android APK (minified with R8 to ~1.5 MB) and publishes artifacts to GitHub Releases.

## Trade-offs of `FROM scratch`

`FROM scratch` is not free and does not fit every workload:

- **No in-container shell debugging:** there is no `sh`, `ps`, `ss`, or `curl`. Troubleshooting depends on clean `stdout` logs, HTTP health endpoints, and `docker logs`.
- **TLS certificates and timezones:** outbound HTTPS requires explicitly copying `ca-certificates.crt` from the builder stage, and timezone rules require embedding `tzdata` when needed.

## Conclusion

For self-contained Go network daemons with no C dependencies, combining `FROM scratch`, a non-root numeric UID, `read_only: true`, and tight memory limits yields a tiny, predictable container. Pairing that with `-race` tests and automated `docker build` checks in CI catches regressions before anything reaches the host.
