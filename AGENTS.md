# AGENTS.md — Krewire Testing

Agent guide for `github.com/krewire/test` ([https://github.com/krewire/test](https://github.com/krewire/test)).

- **Single Dev-Toolchain**: Always run tests via `krew test` (no separate test runner CLI).
- **Quality Gates**:
  - Go: `gofmt -l .`, `go vet ./...`, `krew test` (or `go test ./...`), `CGO_ENABLED=0 go build ./...`
  - TypeScript: `cd ts && npm run build && krew test`
