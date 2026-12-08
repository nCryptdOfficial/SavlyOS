# SavlyOS

SavlyOS is a web-first workspace for organizing sublimation business operations.

## Development

### Requirements

- Node.js (LTS)
- pnpm

### Install dependencies

```bash
pnpm install
```

### Configure environment

Copy the example environment file and provide the required values:

```bash
cp .env.example .env
```

Do not commit secrets or production credentials.

### Prepare the database

```bash
pnpm db:generate
pnpm db:migrate
```

Use the database workflow documented for your environment. Seed data is intended for development only.

### Start the development server

```bash
pnpm dev
```

Open http://localhost:3000.

## Available commands

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the local development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Start the production server |
| `pnpm lint` | Run ESLint |
| `pnpm format` | Format the codebase |
| `pnpm db:generate` | Generate database migrations |
| `pnpm db:migrate` | Apply database migrations |
| `pnpm db:push` | Push the current schema to the database |
| `pnpm db:studio` | Open Drizzle Studio |
| `pnpm db:seed` | Seed development data |

## Project principles

- SavlyOS is the product identity and source of truth.
- Keep authentication, authorization, and data access server-enforced.
- Never use demo credentials against a shared or production database.
- Validate changes in a preview environment before release.
