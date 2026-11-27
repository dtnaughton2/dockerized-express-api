# Dockerized Express API

A small Express 5 JSON API with a health check and an in-memory CRUD example, runnable locally or in Docker.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `docker compose up --build` — build and start the API container on port 8080
- `docker compose down` — stop the container
- API docs: `artifacts/api-server/README.md`
- No database or secret is required; example items are stored in memory and reset when the process restarts.

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- API implementation: `artifacts/api-server/src`
- API contract: `lib/api-spec/openapi.yaml`
- Container setup: root `Dockerfile` and `compose.yaml`

## Product

- `GET /api/healthz` reports service health.
- `/api/items` provides in-memory create, read, update, and delete operations.
- Items do not persist when the service restarts.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
