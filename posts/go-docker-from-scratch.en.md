[cam](https://github.com/pvmarcon/cam) started as a replacement for the official V360 Pro (`FH8616`) camera app, which forces cloud logins and ads. The Go daemon speaks PPCS over UDP directly on the local network, muxes H.264 into fMP4 in pure Go (no FFmpeg), and streams video to the browser over MSE.

Because there are no C dependencies or shell utilities needed at runtime, the final container does not need an OS userland at all.

## Static build and `FROM scratch`

The `Dockerfile` uses two stages: compile a static binary with `CGO_ENABLED=0`, then copy only the binary into an empty image.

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

`-trimpath` and `-ldflags="-s -w"` strip symbol tables and DWARF debug data, keeping the final image around **10 MB**. The trade-off with `FROM scratch` is losing `sh` and `curl` for `docker exec` debugging, so `stdout` logs and simple health endpoints have to carry the weight.

## LAN UDP broadcast and `network_mode: host`

To discover the camera without hardcoding an IP address, the daemon sends a UDP broadcast on port `32108`. Under Docker's default `bridge` network, the container sits behind NAT on a separate subnet and broadcast packets never reach Wi-Fi devices.

On Linux hosts (or a Raspberry Pi), setting `network_mode: host` in `docker-compose.yml` solves this cleanly. On Docker Desktop (Windows/macOS), containers live inside a VM so host networking does not bind directly to the LAN interface; running the native Go binary is simpler there.

## Checks on GitHub Actions

`.github/workflows/ci.yml` runs on every push:

```bash
go test -v -race ./...
CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -trimpath -ldflags="-s -w" -o camd-linux-amd64 ./cmd/camd
docker build -t camd:ci ./daemon
```

If race tests, static compilation, or `docker build` fail, no artifact gets uploaded.
