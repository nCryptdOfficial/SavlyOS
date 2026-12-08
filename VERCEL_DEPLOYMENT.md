# Vercel deployment preparation

This repository is a Next.js application. Vercel can use the native Next.js build output; do not set a custom output directory or use a standalone Docker-style output for the Vercel deployment.

## Vercel project settings

- Framework preset: Next.js
- Root directory: repository root
- Install command: let Vercel detect pnpm from `pnpm-lock.yaml` and `package.json`
- Build command: `pnpm build`
- Output directory: leave unset / use the Next.js default
- Production branch: `main` only after the deployment-readiness checks below pass
- Use a Preview deployment from this preparation branch first

## Required environment variables

Configure these in Vercel Project Settings → Environment Variables. Use separate values for Preview and Production where appropriate.

| Variable | Required | Notes |
| --- | --- | --- |
| `BETTER_AUTH_SECRET` | Yes | Generate a unique, high-entropy secret. Never commit it or reuse a sample value. |
| `BETTER_AUTH_URL` | Yes | Set to the exact deployed origin, e.g. the Vercel Preview URL for Preview and the production domain for Production. |
| `DATABASE_URL` | Yes | PostgreSQL connection string for the matching environment. Use a provider-supported serverless/pooling connection string where appropriate. |
| `GITHUB_CLIENT_ID` | If GitHub sign-in is enabled | OAuth application client ID. |
| `GITHUB_CLIENT_SECRET` | If GitHub sign-in is enabled | OAuth application secret; keep private. |
| `GOOGLE_CLIENT_ID` | If Google sign-in is enabled | OAuth client ID. |
| `GOOGLE_CLIENT_SECRET` | If Google sign-in is enabled | OAuth client secret; keep private. |

The current Better Auth configuration reads both GitHub and Google provider credentials. If either provider is not configured, disable that provider in the application configuration before relying on that login method.

## OAuth callback URLs

For each OAuth application, configure the callback URL against the deployed origin:

- GitHub: `<BETTER_AUTH_URL>/api/auth/callback/github`
- Google: `<BETTER_AUTH_URL>/api/auth/callback/google`

For Preview deployments, register the exact preview callback URL if the OAuth provider and its policy permit it. Otherwise, test OAuth on a stable staging hostname. Do not assume a production OAuth callback will accept arbitrary preview hostnames.

## Database setup and migrations

1. Provision a dedicated PostgreSQL database for Preview/staging and another for Production, or otherwise ensure strict data isolation.
2. Set `DATABASE_URL` in the matching Vercel environment.
3. Review the checked-in Drizzle schema and migrations.
4. Apply migrations deliberately using the repository's `pnpm db:migrate` command from a trusted environment with the matching database URL.
5. Verify sign-up/sign-in and the application's database-backed pages against Preview before promoting anything to Production.

Do not use `pnpm db:push` as an unreviewed production schema deployment mechanism.

## Security and release gates

- Never commit `.env`, database URLs, OAuth secrets, or `BETTER_AUTH_SECRET`.
- Do not run `pnpm db:seed` or `pnpm db:seed -- --force` against Preview or Production. The current seed script contains a known public test account and password; replace it with a secure, explicitly controlled admin-provisioning process before any production use.
- The repository currently declares Next.js `16.2.2` and `eslint-config-next` `16.0.7`. Align and lock these versions in a separate dependency change, then run install, lint, type-check (if configured), and production build checks.
- Confirm that the selected PostgreSQL provider, connection mode, and any database driver behavior are compatible with Vercel's Node.js runtime.
- Test authentication callbacks, session persistence, database reads/writes, image loading, and error handling in a Preview deployment.
- Do not promote to Production until CI and a real Preview deployment pass.

## Current verification boundary

This preparation change only removes the explicit `output: "standalone"` setting so Vercel can use its native Next.js output handling, and documents the deployment setup. A successful local build, Vercel Preview deployment, OAuth flow, and database migration have not yet been verified.
