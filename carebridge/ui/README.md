# CareBridge UI guide

## Run the workspace
Use Node 24. From this folder run npm ci, npm run typecheck, npm run dev. Visit http://localhost:3000. Run npm run build for a production compilation. npm run bridge creates build/grid.js for the existing browser prototype. The Next.js app does not need the bridge.

For a pnpm Turborepo, copy packages/ui into packages/ui and merge the app files under apps/web. Set @carebridge/ui to workspace:* in apps/web/package.json. Merge transpilePackages, aliases and PostCSS settings. Retain your root pnpm lockfile and run pnpm install. Use pnpm --filter @carebridge/web build. In an existing project with src/app, place app, components and features under src together and adjust @/* and Tailwind source paths. Keep one root layout and one global stylesheet.

## Ownership and dependencies
apps/web/app contains App Router entry points and layout. Routes compose features. Prefer server components for data fetching and pass only approved DTOs into client components.
apps/web/features/records/catalog.json contains fictional module fixtures and API mappings. The record pages use features/records/list.tsx for interactions.
packages/ui/src/components contains nine registry primitives from shadcn/ui new-york-v4 with local import paths. The MIT license is included. Both workspaces have components.json. Add registry components from apps/web using pnpm dlx shadcn@latest add tooltip. Review the changes before replacing a customized component.
packages/ui/src/organisms composes primitives. Keep role names, HTTP, domain enums and storage out of this package. The direction is route to feature to pattern to primitive. Only the feature knows when a record can be changed.
packages/ui/src/theme.css owns semantic colors, focus outlines and corner radii. apps/web/app/globals.css imports the theme once. Use text-muted-foreground for secondary content and primary for main actions. Status always includes a visible label.

## Add an appointments screen
1. Create apps/web/features/appointments with columns.ts, appointment-list.tsx, api.ts and tests. Create app/appointments/page.tsx for the route. Reuse PageHeader, RecordGrid and RecordDialog.
2. In api.ts call GET /api/v1/appointments with verified session context and selected X-Organization-Id. Use an authenticated server fetch or same-origin client. Do not cache patient data across users. Validate the response and project id, approved labels, a localized start time and status. Do not send clinical notes to a travel user. Clear client caches on role, tenant or session changes.
3. columns.ts exports Column[] with name, startsAt and status keys. In the client view, pass rows, columns, label and onOpen. Set kind to status for status badges. Keep stable IDs. For timestamp order, sort by ISO values before localization or delegate sorting to the API. The demo only sorts displayed strings and same-currency numeric values.
4. Load detail by ID through a scoped service. Gate confirmation with appointments.transition from GET /api/v1/me/context. POST /api/v1/appointments/{id}/transition with toStatus and a stable Idempotency-Key. Disable repeated submissions. Re-fetch on success and 409. Let NestJS verify assignment, organization, allowed transition and field access. Do not trust role selections in the browser.
5. Pass loading, error and onRetry into RecordGrid. Render access denied separately on 403. Use empty results for scoped searches. Handle 401 through sign-in. Keep sensitive values out of alerts and logs. With cursor pagination, replace local filtering, sorting and pagination together with server queries. Do not imply search across unloaded pages.

## Review before release
Check keyboard-only navigation, visible focus, Escape and dialog focus return, zoom at 200%, mobile overflow, long names, empty lists, failure recovery and role changes. Test multiple organizations and restricted fields, stale data and concurrent mutations. No clinical data belongs in fixtures or public builds. The frontend uses static demo data. The CRM adapter renders the same grid for existing list screens and preserves their detail actions. Neither includes a live API connection.
