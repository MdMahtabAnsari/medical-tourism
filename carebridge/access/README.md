# Access revision • Start with docs/ACCESS.md

# CareBridge — Drizzle RC & NestJS implementation blueprint
**69 domain tables + 8 Better Auth scaffold tables · 37 Postgres enums · 202 proposed API operations · 15 role codes**

This independent implementation reference matches the CareBridge prototype. Tables, relations, indexes, tenant composite foreign keys, enums, TypeScript inferred types, permission seeds and design contracts are included. It is not a production-tested backend. The live CRM still runs with fictional browser-local data.

## Architecture
Next.js App Router → NestJS application API + Better Auth handler → Drizzle ORM RC → PostgreSQL.
Private object storage (R2/S3) for documents, with encrypted content and short-lived access. Worker processes outbox/jobs, gateway webhooks, email/WhatsApp, scan and exports. Do not put PHI/PII into logs, URLs, event payloads or public analytics. No card numbers or CVC stored.

## Workspace structure
- packages/database/src/schema/auth.ts: 8-table **bootstrap example**, regenerate based on your installed Better Auth plugin versions before first migration.
- packages/database/src/schema/enums.ts + access.ts, providers.ts, crm.ts, clinical.ts, finance.ts, travel.ts, operations.ts: domain pgTable definitions.
- tables.ts / index.ts: explicit table exports and types. relations.ts uses defineRelations (RC/RQB v2). No legacy relations() imports.
- packages/database/src/index.ts: node-postgres Pool + drizzle({ client: pool, relations }).
- packages/auth/src: shared plugin configuration, CLI-only generation entrypoint, runtime auth adapter.
- apps/api/src: NestJS access context + guard + example lead read controller/service and approval conversion transaction; not every endpoint is implemented.
- docs/schema-catalog.json: searchable schema metadata; docs/api-catalog.json: route/permission/body metadata; docs/openapi.json: import in Swagger Editor, Postman or Insomnia. OpenAPI response DTO descriptions and action-specific fields need final validation schemas.
- docs/role-policy.json: 15 role seed mapping; packages/database/src/seed-policy.ts.
- docs/implementation-notes.md: workflows, field restrictions and testing priorities.

## Install and migrate (in your existing Turborepo)
1. Copy packages/database and packages/auth into your workspace, merge package.json/tsconfig intentionally; keep a single dependency lockfile. The sample uses pnpm workspace and ESM NodeNext. In production replace the latest/rc tags with compatible exact versions from your tested lockfile.
2. Start PostgreSQL locally: docker compose up -d. Copy .env.example into package directories (or configure existing dotenv strategy); generate secure secret; never commit real env. 
3. pnpm install. Alternatively from your database package:
   pnpm add drizzle-orm@rc pg
   pnpm add -D drizzle-kit@rc @types/pg
4. pnpm auth:generate (or from packages/auth: pnpm dlx auth@latest generate --config ./src/auth.generate.ts --output ../database/src/schema/auth.ts --yes).
   Compare generated names and types with bootstrap fields. Preserve composite tenant relations and indexes. If CLI emits legacy relations, retain table definitions and remove generated legacy relation declarations where necessary; use our separate RC relations.ts. The CLI-only config avoids circular importing auth tables or domain DB before generation. If the installed adapter expects a different Drizzle RC range, pin a compatible stack and re-test. Never blindly apply auth schema over production.
5. pnpm db:generate → inspect SQL, including foreign keys, check constraints, unique keys → pnpm db:migrate. Drizzle Kit manages migrations; do not use Better Auth migrate for this Drizzle adapter. Test from empty DB AND upgrade snapshot. Do not use push directly on production.
6. pnpm typecheck. Add actual NestJS and Next.js app packages to your existing workspace; wire email delivery, auth mounting, DTOs and service implementations. Seed role policy only after organization creation, then provision owner out of band with MFA and a verified membership.
7. Seed test organization twice, ensure idempotent policy inserts, test all route permissions. Never auto-grant business OWNER from Better Auth global admin.

## Key decisions
- Better Auth organization membership is identity boundary. Every user, including patient/partner, gets a least-privilege membership and domain principal via invitation/verified link. Business roles are separate DB rows; the global admin plugin is omitted. Disable public organization creation.
- Every business table has UUID PK, organizationId text and timestamps. Composite FKs require same organization. All queries must still filter on tenant and authorization scope. RQB relations are not security. Add per-transaction PostgreSQL RLS defense-in-depth before production (do not enable without role coverage and auth exceptions).
- Money is numeric(19,4), rates and percentages separately typed; resolve currency precision and round server side using decimal arithmetic. Returns are strings. Never sum different currencies; original currency is immutable. No direct client totals, approval state, tenant, role or actor fields.
- Encryption: ciphertext fields are application-encrypted using authenticated encryption and managed keys; storageKey/keyVersion are internal. Searchable identity fingerprint should use keyed HMAC with controlled rotation; never plain passport hash. Encrypt backups and sensitive data at rest/in transit.
- The API catalog is a design contract and not executable generated controllers. Each route needs DTO validation and role-specific serializers; never expose raw select(*) data. In examples, the guard requires live membership and explicit active role grants, not a trusted role header.

## Official references
- https://orm.drizzle.team/docs/relations — current RC installation + defineRelations and RQB v2
- https://orm.drizzle.team/docs/relations-v1-v2 — migrate legacy relations()
- https://better-auth.com/docs/adapters/drizzle — database adapter & generation
- https://better-auth.com/docs/concepts/cli — generation options
- https://better-auth.com/docs/integrations/nestjs — NestJS integration (community-maintained)
