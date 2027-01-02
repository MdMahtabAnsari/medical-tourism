# Atomic design and frontend routing

## Atoms
packages/ui/src/components contains the shadcn registry files. Keep their paths stable for CLI updates. atoms/index.tsx exports the individual Button, Label, Input, Badge and Separator primitives. Use theme.css for shared colors and spacing. Compose complex registry components such as Table and Dialog inside organisms.

## Molecules
Combine primitives for a single purpose. TextField joins a label, input and optional hint with a stable ID. StatusBadge renders a readable label and color. Metric and PageHeader accept data and actions from a feature. Keep API calls and role checks outside these components.

## Organisms
RecordGrid owns local search, sort, status filtering, pagination and accessible loading, empty and retry states. It receives projected rows, columns and an onOpen callback. RecordSummary presents a definition list. RecordDialog handles the modal interaction. Navigation belongs to apps/web/components because it uses Next.js routing. EnquiryForm belongs to the leads feature because its fields are domain specific.

## Templates
Shell provides navigation and a main landmark. WorkspacePage provides title, description, optional actions and a content slot. Neither template owns the records. A route can place a grid, summary, report or form into the same layout.

## Pages
app/page.tsx renders the dashboard. app/[module]/page.tsx renders a list and app/[module]/[id]/page.tsx renders a detail. app/leads/new/page.tsx adds a dedicated form. These are App Router routes, separate from the /api/v1 paths. The published site adds /frontend as its base path. Local development defaults to /. Link and router.push accept paths without that prefix.

## Add a module
Add one catalog entry with a unique slug, title, group, description, columns and fictional rows. Include the API path, required permission and roles from the contract. Give each row a stable URL-safe ID and every visible column a string value. The navigation and both record routes derive from this catalog. Add a specific route for forms or workflows and compose shared patterns. Keep feature validation, translations, mutation logic and access rules in the feature layer. For a new primitive, use the registry and add a named public export. For shared patterns, write props that describe the data and callbacks instead of hardcoding module names.

## Build and test
Run npm ci, npm run typecheck, npm run build and node tests/routes.mjs from the repository root. npm run dev starts a local development server. To reproduce the hosted prefix set NEXT_PUBLIC_BASE_PATH=/frontend before the build. The build produces apps/web/out for static hosting. Serve that directory under the same base path. The app uses an npm lockfile and includes pnpm workspace instructions in README.md.

## Data and access
All statically generated demo routes and their fictional records are public. The role filter in the CRM route explorer describes the intended read policy. It cannot protect pages. Never put patient records in the static catalog. Production requires a server deployment, replacing output export, fixture loading and static record params with authenticated lookups. Verify the session and membership, then enforce scoped API queries, field projection and write permissions in NestJS. Invalidate cached rows on identity changes. Handle 401, 403, 404 and conflict states separately. Use server cursors, validated input and server-side audit events. Demo enquiries use session storage and open as dialogs. Task changes reset when leaving a detail page.

## CRM navigation
Open /crm locally or /frontend/crm/ on the hosted site. The CRM sidebar links directly to the board for lead readers. The Frontend routes shortcut opens the directory for roles with technical blueprint access. The CRM host and the Next.js demo use separate browser data. The Next.js list and pipeline share session drafts via useRecords, which opens generated records by URL and drafts in a dialog. The board filters by coordinator and free text. It does not change stages.

Reuse StageBoard with an ordered list of stages, typed rows with stable IDs, a stageOf callback and a renderItem slot. RecordTile provides summary and footer slots. The leads feature supplies labels, search and navigation. Unknown stages appear after the configured stages.
