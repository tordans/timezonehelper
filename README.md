# Timing Sparks

A Vite + React 19 SPA for comparing timezones and dragging a meeting range. URL search params are the source of truth, so a link is a shareable view.

This is a **Vite SPA** (not TanStack Start, not Next.js). Runtime and tooling are **Bun**, a local Node is not needed.

## Requirements

- [Bun](https://bun.sh), version see `.bun-version`

## Setup

```bash
bun install
bun run dev
```

## Scripts

| Script                    | Role                                                     |
| ------------------------- | -------------------------------------------------------- |
| `dev`                     | Vite dev server (`bun --bun`)                            |
| `build`                   | Production client build                                  |
| `preview`                 | Preview the production build                             |
| `type-check`              | `bun check` (TypeScript 7)                               |
| `lint` / `lint-check`     | `bun lint` (mutating / CI read-only)                     |
| `format` / `format-check` | `bun fmt` (mutating / CI read-only)                      |
| `test-run`                | `bun test`                                               |
| `knip` / `knip-warn`      | Unused files/deps (strict / advisory)                    |
| `check`                   | Local verify: type-check, lint, format, tests, knip-warn |
| `check-ci`                | Read-only CI verify                                      |
| `check-pre-push`          | Mutating verify including strict knip                    |

## Stack

- React 19 + Vite 8, React Compiler via `@vitejs/plugin-react` (`compiler: true`)
- TanStack Router search params (Zod 4) — not nuqs
- TanStack Query for timezone search
- Zustand for ephemeral UI (search box, drag, clock tick)
- Tailwind CSS v4
