# SavlyOS — Turso / libSQL Migration Audit

**Status:** Audit only — no runtime migration implemented  
**Repository baseline:** `main`  
**Audit branch:** `audit/turso-libsql-migration`  
**Decision requested:** Evaluate replacing the current Neon/PostgreSQL implementation with Turso/libSQL.

## Executive decision

**Technically feasible; not approved for implementation or production cutover by this audit.**

The current repository is a Next.js shadcn-admin application whose database implementation is PostgreSQL-specific. Drizzle supports the libSQL driver used by Turso, and Better Auth's Drizzle adapter supports the SQLite provider. This means the migration is achievable without replacing the ORM or rewriting the authentication product, but it is a database-dialect migration—not a connection-string-only change.

There is also an architecture decision to reconcile: SavlyOS's previously accepted target architecture designates PostgreSQL as the authoritative cloud database and SQLite as native offline persistence. Replacing cloud PostgreSQL with Turso/libSQL would supersede that decision. That change needs explicit architecture approval before implementation.

Recommended next step: keep this PR documentation-only, run a separate Turso proof of concept against a disposable database, and decide whether to formally revise the authoritative database decision before any application migration.

## 1. Current implementation verified in source

| Area | Current state | Evidence |
|---|---|---|
| ORM | Drizzle ORM `^0.44.7` | `package.json` |
| Database driver | `@neondatabase/serverless` + `drizzle-orm/neon-http` | `db/index.ts` |
| Schema dialect | PostgreSQL `pg-core` | `db/schema.ts` |
| Drizzle Kit | `dialect: "postgresql"` | `drizzle.config.ts` |
| Auth persistence | Better Auth Drizzle adapter with `provider: "pg"` | `lib/auth.ts` |
| Seed utility | Neon client and PostgreSQL-specific Drizzle calls | `scripts/seed-user.ts` |
| Migration history | PostgreSQL DDL, UUID defaults, timestamps, foreign keys | `db/migrations/0000_sparkling_ken_ellis.sql` |
| Environment | `DATABASE_URL` documented as PostgreSQL URL | `.env.example` |

The current schema contains four Better Auth tables: `user`, `session`, `account`, and `verification`. No SavlyOS operational-domain tables were found in the inspected schema. This makes the current data-model conversion relatively bounded, but the wider application still needs a complete query/API audit before implementation.

## 2. Compatibility assessment

### Supported path

- Drizzle has a libSQL driver that can connect to local SQLite files and remote Turso databases through `@libsql/client`.
- Better Auth's Drizzle adapter documents `provider: "sqlite"`.
- The existing Better Auth integration can therefore retain the Drizzle adapter pattern, subject to version-specific compatibility tests and schema regeneration/verification.

### Required changes

1. Replace Neon driver dependency and database initialization with the Drizzle libSQL driver.
2. Convert schema declarations from `pgTable` / `pg-core` to `sqliteTable` / `sqlite-core`.
3. Convert PostgreSQL UUID and timestamp column representations to explicit SQLite-compatible storage modes. Recommended initial convention: UUID identifiers stored as text and timestamps stored as integer milliseconds or consistently formatted UTC ISO-8601 text. Select one convention and test all Better Auth read/write paths.
4. Change Better Auth Drizzle adapter provider from `pg` to `sqlite`.
5. Change Drizzle Kit configuration to `dialect: "sqlite"` and the appropriate libSQL credentials.
6. Replace PostgreSQL migration history with a separately generated SQLite/libSQL migration chain. Do not edit or reinterpret the existing PostgreSQL migration as if it were portable.
7. Update the seed script to use the shared database client and SQLite-compatible insert/read-back semantics. Remove the hard-coded public test-admin credential from seed behavior and README before any production use.
8. Audit every query for PostgreSQL-specific features, including `returning()`, UUID generation, timestamp handling, raw SQL, conflict behavior, transaction assumptions, and parameter limits.
9. Update environment examples and Vercel Preview configuration to use a Turso database URL and authentication token. Never commit tokens.
10. Add integration tests against an isolated Turso database and a local SQLite/libSQL test database.

## 3. Important implementation risks

| Risk | Severity | Required control |
|---|---|---|
| PostgreSQL schema/migration incompatibility | High | Generate a new SQLite migration baseline; validate foreign keys, unique constraints, defaults, and indexes |
| Better Auth date/ID representation | High | Run sign-up, sign-in, session refresh/read/delete, OAuth account linking, and verification tests |
| Driver/runtime compatibility in Next.js/Vercel | Medium | Verify supported Node runtime, connection lifecycle, and deployed Preview behavior |
| PostgreSQL-specific query behavior | High | Search all database calls and test result semantics; do not assume all PostgreSQL query methods translate |
| Existing data migration | Medium (currently appears limited) | Inventory actual records; export/import with row counts, checksums, and referential-integrity checks |
| Tenant isolation / future business data | High | Preserve server-enforced tenant scoping and design tenant indexes/constraints before domain tables are added |
| Offline sync semantics | High | Keep SQLite offline outbox independent; define idempotency, conflict resolution, replay, and sync checkpoints |
| Operational limits and vendor dependency | Medium | Evaluate Turso plan limits, region/replica behavior, backups, restore, observability, and exit/export procedure |

## 4. Proposed target design if Turso is approved

- Next.js remains the web application and API layer.
- Drizzle remains the ORM.
- Turso/libSQL becomes the cloud database only after the architecture decision is revised.
- Native SQLite persistence remains a separate local/offline store; do not treat the cloud Turso database as a replacement for device-side offline storage.
- Keep database access behind a provider-neutral server service/repository boundary. Do not let Turso SDK types leak into route handlers or domain services.
- Keep OpenAPI contracts and API behavior independent of the database vendor.
- Keep tenant isolation, authorization, idempotency, and audit behavior enforced server-side.
- Use separate Turso databases/tokens for local development, Preview, and Production.
- Production credentials must be least-privilege and stored only in the deployment platform's encrypted secret store.

If the authoritative PostgreSQL decision is retained, Turso should remain a non-production experiment and should not become the primary cloud database.

## 5. Staged migration plan (not executed)

### Phase A — Architecture and inventory
- Obtain explicit approval to supersede PostgreSQL as the authoritative cloud database.
- Inventory all schema objects, queries, raw SQL, API routes, auth flows, seed scripts, and operational data.
- Record Turso plan limits, region strategy, backup/restore expectations, and cost assumptions.

### Phase B — Disposable proof of concept
- Create an isolated Turso database for testing only.
- Implement the libSQL driver in a throwaway branch or isolated proof-of-concept package.
- Generate SQLite schema/migrations from the Better Auth configuration and compare them to the current auth schema.
- Test Better Auth email/password and OAuth callback flows, session persistence, account linking, and cleanup.
- Test the actual Vercel Preview runtime with Preview-only credentials.
- Verify migration, backup, restore, and export behavior.

### Phase C — Application conversion
- Convert schema and database initialization.
- Convert seed scripts and all database query call sites.
- Add integration tests for CRUD, constraints, transactions, idempotency, tenant scoping, and concurrent writes.
- Regenerate lockfile with the repository's pinned pnpm version.
- Run lint, typecheck, unit tests, integration tests, and production build.

### Phase D — Data migration and release gates
- Take a consistent source snapshot and perform a repeatable export/import.
- Verify row counts, key mappings, timestamps, uniqueness, and foreign-key integrity.
- Run a read-only comparison before any cutover.
- Define rollback to PostgreSQL, including write-freeze and data reconciliation.
- Require explicit production authorization and a separately reviewed release plan.

No phase above has been executed by this audit.

## 6. Acceptance criteria before implementation can be approved

- [ ] Architecture decision explicitly updated: PostgreSQL or Turso is the authoritative cloud database.
- [ ] Disposable Turso proof of concept passes on the target Vercel runtime.
- [ ] Better Auth adapter/schema compatibility confirmed against the exact installed package versions.
- [ ] All current and newly discovered PostgreSQL-specific query usage is catalogued and addressed.
- [ ] SQLite/libSQL migration chain is generated and reproducible from a clean database.
- [ ] Auth, tenant isolation, idempotency, and data-integrity tests pass.
- [ ] Backup, restore, export, and rollback procedures are demonstrated.
- [ ] Preview-only deployment verified; no production environment or data is changed.
- [ ] Security review confirms secret handling and least privilege.
- [ ] Lockfile, lint, typecheck, tests, and build evidence are attached to the implementation PR.

## 7. Explicit scope and safety boundaries

This pull request adds an audit document only. It does **not**:
- change application runtime code or database dependencies;
- change the PostgreSQL schema or existing migrations;
- create a Turso database or store credentials;
- modify Vercel environment variables or deployment settings;
- run migrations, seed data, or copy production data;
- deploy or promote Production;
- merge itself or any other pull request.

## 8. Reference documentation

- [Drizzle ORM — Turso Cloud connection](https://orm.drizzle.team/docs/sqlite/connect-turso)
- [Drizzle ORM — SQLite getting started](https://orm.drizzle.team/docs/sqlite/get-started-sqlite)
- [Better Auth — Drizzle adapter](https://better-auth.com/docs/adapters/drizzle)
- [Better Auth — Database concepts](https://better-auth.com/docs/concepts/database)
