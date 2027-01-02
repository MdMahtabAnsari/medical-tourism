# CareBridge · Solo founder CRM

This is an isolated, local demo for fictional medical travel cases. Use Node.js 24. Run the commands below at the repository root. No credentials or databases are required.

## Run

```sh
node carebridge/scripts/start.cjs
```

Open [the command centre](http://127.0.0.1:4173/automation/), select **Complete journey** and **Hands-free**, then press **Start demo**. In about 35 seconds the example reaches follow-up. Inspect an event to see its expected API operation and affected tables. Stop the server with Ctrl+C. Set CRM_PORT to change the port. Use 127.0.0.1 in the address bar.

The [main CRM](http://127.0.0.1:4173/) includes role previews, the organization setup walkthrough, provider, finance, travel and case modules, an approval queue and the technical blueprint. Its original sample records are separate from the worker's cases and from the Next.js fixtures.

For the optional [Next.js frontend](http://127.0.0.1:4173/frontend/crm/) and React grid, stop the server and run

```sh
node carebridge/scripts/start.cjs --full
```

This invokes npm ci in carebridge/ui, typechecks, builds the bridge and exported frontend, checks links and starts the same local server. It requires npm registry access. The quick start uses native CRM tables until these assets exist. The root pnpm workspace and lockfile stay separate. Re-run --full after UI changes. To check the demo without installing frontend dependencies, run

```sh
node carebridge/scripts/test.cjs
```

The test builds dist and uses a temporary data directory and loopback port. Stop the running demo before rebuilding. For the access scaffold, work in carebridge/access and follow docs/ACCESS.md. Use pnpm install, pnpm typecheck and pnpm test there. Do not apply the schema preview directly to an existing database.

## Test cases

1. Save a lead.created rule in Workflow builder. Start a journey. Inspect the owner task or the outbox. Rules apply to future runs.
2. Select Review approvals. Approve conversion, then decline sharing. The journey stops before provider contact.
3. Select Missing document. Supply the sample referral after the reminder. The worker resumes.
4. Select Provider timeout. Wait for a retry, or retry manually.
5. Try Quote declined, Consent withheld and Duplicate payment event. Inspect the resulting trace, balance and delivery count.
6. Close the tab after starting. Reopen while the process runs. The worker keeps advancing. Restart the server to resume an unfinished journey from disk.

## Architecture

| Folder | Purpose |
| --- | --- |
| public | CRM, authorization simulator, developer guide and browser UI |
| public/automation | Shared scenario engine, seven scripted agents, owner dashboards and integration guide |
| scripts | Local server, generator, test suite and event-to-table mappings |
| ui/apps/web | Next.js App Router, 21 modules, list, detail, enquiry and pipeline pages |
| ui/packages/ui | shadcn primitives, molecules, organisms, templates and theme |
| access/packages | Better Auth configuration, permissions, Drizzle tables, relationships and policy seeds |
| access/apps | NestJS guard, lead handlers, transaction example and frontend auth client |
| access/docs | Schema, access policy, setup notes and OpenAPI design contracts |

Source previews and ZIP downloads use the explicit file list in scripts/sources.json. Only include safe example files. Never add real credentials. The build recreates dist and never serves the repository root.

## Local worker API

The local single-owner worker handles one active journey at a time. GET /api/demo/state returns the current version, rules and up to 30 journeys. Send application/json with the latest numeric version on each POST. Refresh on HTTP 409. A pause, stop or fast-forward can catch up with the same running journey when expected is Running.

| POST path under /api/demo | Additional fields |
| --- | --- |
| runs | profile (0–3), scenario (0–5), manual (boolean), channel (Email or WhatsApp) |
| runs/action | id, action (pause, resume, fast, approve, reject, supply, retry or stop), optional expected |
| workflows | trigger (event name), action (Owner task, Email or WhatsApp) |
| workflows/toggle or workflows/remove | id |
| tasks/complete | id (journey), key (numeric rule ID) |

State is shared by local tabs and stored in carebridge/.data/journeys.json. To reset only the demo, stop the process and move that file to a backup location. Do not expose the local server on a network. It has no real operator authentication or encrypted storage.

The [API explorer](http://127.0.0.1:4173/automation/api/) documents the 202 domain contracts and 17 proposed extensions. Their production paths are specifications. No external AI, WhatsApp, email, storage, billing, booking or clinical services are called. The guide explains the intended queue and integration architecture. Production work still includes authenticated handlers, tenant enforcement, real provider adapters, secure storage, independent approvals and integration tests.
