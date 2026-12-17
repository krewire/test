# AGENTS.md — Krewire Testing

Agent guide for `github.com/krewire/test` ([https://github.com/krewire/test](https://github.com/krewire/test)).

## Quality Gates
- Go: `gofmt -l .`, `go vet ./...`, `go test ./...`, `CGO_ENABLED=0 go build ./...`
- TypeScript: `cd ts && npm run build && npm test`
