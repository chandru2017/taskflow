# TaskFlow

TaskFlow is a production-ready monorepo foundation for a full-stack Todo Management SaaS
application. This phase contains only the project infrastructure and a backend health endpoint.

## Technology stack

- pnpm workspaces
- React 19 and Vite
- Express and Node.js
- Strict TypeScript
- ESLint flat configuration
- Prettier
- Husky, lint-staged, and Commitlint

## Structure

```text
taskflow/
├── apps/
│   ├── client/  # React frontend
│   └── server/  # Express backend
├── pnpm-workspace.yaml
├── tsconfig.base.json
└── package.json
```

## Prerequisites

- Node.js 22 or newer
- pnpm 10 or newer

## Installation

```sh
pnpm install
```

## Environment

Copy the examples before starting the applications:

```sh
cp apps/server/.env.example apps/server/.env
cp apps/client/.env.example apps/client/.env
```

The backend supports `PORT` and `CLIENT_ORIGIN`. The frontend supports `VITE_API_BASE_URL`.

## Development

Start both applications:

```sh
pnpm dev
```

Start them independently:

```sh
pnpm dev:client
pnpm dev:server
```

The client runs on <http://localhost:5173> and the backend health endpoint is available at
<http://localhost:3001/api/health>.

## Build and validation

```sh
pnpm build
pnpm typecheck
pnpm lint
pnpm format
pnpm format:check
pnpm check
```

`pnpm check` runs type checking, ESLint, and the Prettier check.

## Commit convention

Use Conventional Commits:

```text
feat: add authentication foundation
fix: resolve login validation issue
docs: update project documentation
chore: configure monorepo tooling
```

Husky runs lint-staged before commits and Commitlint on commit messages. Invalid commit messages are
rejected.
