# SavlyOS Turso Proof-of-Concept Results

**Database:** `savlyos-turso-poc`  
**Engine:** libSQL  
**Region:** `aws-ap-northeast-1`  
**Purpose:** Isolated database-engine smoke test only  
**Production connection:** None  
**Application connection:** None

## Results

| Test | Result | Evidence |
|---|---|---|
| Dedicated database provisioned | PASS | New database `savlyos-turso-poc` created; no existing nCryptd/AgentOS database reused |
| Delete protection | PASS | Turso database delete protection enabled |
| SQLite DDL | PASS | Created isolated probe tables |
| Text primary key | PASS | `TEXT PRIMARY KEY NOT NULL` accepted |
| Integer timestamp storage | PASS | Integer epoch-millisecond value round-tripped |
| JSON text payload | PASS | JSON string stored and read back |
| Unique constraint declaration | PASS | Composite unique constraint accepted in table DDL |
| Foreign-key configuration | PASS | `PRAGMA foreign_keys` returned `1` |
| Valid foreign-key insert | PASS | Tenant and child record inserted and joined |
| Invalid foreign-key insert | PASS | SQLite rejected orphan row with `FOREIGN KEY constraint failed` |
| Better Auth end-to-end integration | NOT TESTED | No application runtime or Turso application token configured |
| Drizzle libSQL driver integration | NOT TESTED | No repository dependency install/runtime available in this execution |
| Vercel Preview integration | NOT TESTED | No Vercel environment variables changed and no deployment triggered |
| OAuth flows | NOT TESTED | No OAuth credentials configured |

## Interpretation

The live isolated Turso database accepted the basic SQLite/libSQL schema, text identifiers, integer timestamp storage, JSON text, unique constraints, and enforced foreign keys. This confirms that the connected Turso organization can provision and operate a dedicated libSQL database for a basic relational data model.

This is **not** evidence that SavlyOS's current Better Auth or Drizzle integration works against Turso. The application-level adapter, schema mapping, migration generation, query semantics, transaction behavior, and Vercel runtime remain unverified.

## Environment and safety

- Database name: `savlyos-turso-poc`
- Hostname: `savlyos-turso-poc-ncryptd.aws-ap-northeast-1.turso.io`
- Delete protection: enabled
- No application token or database credential is recorded in this repository.
- No existing database was modified.
- No production data was copied.
- No production Vercel environment was changed.
- No deployment was triggered.

## Next technical gate

To complete an application-level proof of concept, provision a scoped application token through Turso's secure credential workflow, store it only as Preview environment secrets, and run a separate test branch that:
1. installs the exact libSQL and Drizzle driver versions;
2. defines Better Auth's SQLite schema using the installed Better Auth version's documented schema contract;
3. runs Drizzle Kit generation against an empty disposable database;
4. exercises Better Auth user/session/account/verification operations;
5. tests all repository query call sites and migration behavior;
6. builds and verifies a Vercel Preview without touching Production.

Do not migrate the authoritative SavlyOS database until this gate passes and the architecture decision is explicitly approved.
