# Krewire Testing (`krewire/test`)

> **Expressive, PestPHP & Vitest-inspired polyglot testing framework for Go and TypeScript — executed via the unified `krew test` command.**

Krewire uses **`krew` as its single developer toolchain**. There is no separate test runner binary; run all Krewire Testing suites with **`krew test`** (`krew test --filter`, `krew test --watch`, `krew test --coverage`).

- **Go** (`github.com/krewire/test`): `Describe`, `It`, `BeforeEach`, `AfterEach`, `Expect(t, val).ToEqual(...)`, and `HTTP(t, handler).Get(...).AssertStatus(200)`.
- **TypeScript** (`@krewire/test`): `describe`, `it`, `test`, `beforeEach`, `afterEach`, and `expect(val).toBe(...)` / `.toEqual(...)` / `.toThrow(...)` built on `node:test`.
