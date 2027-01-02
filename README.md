# Medical tourism · CareBridge

Run the CRM with Node.js 24 from the repository root.

```sh
node carebridge/scripts/start.cjs
```

Open [Solo automation](http://127.0.0.1:4173/automation/) and select **Start demo**. The [main CRM](http://127.0.0.1:4173/) and [API explorer](http://127.0.0.1:4173/automation/api/) run on the same server. Use fictional records only.

- `pnpm crm` starts the dependency-free demo.
- `pnpm crm:full` installs the isolated UI dependencies with npm and builds the Next.js pages and shadcn grid before starting.
- `pnpm crm:test` checks scenarios, contracts and local routes.
- [Project guide](carebridge/README.md) covers the workflow, source folders, auth scaffold, tests and limitations.

The original Turborepo web and API starter apps remain available separately.

# shadcn/ui monorepo template

This is a Next.js monorepo template with shadcn/ui.

## Adding components

To add components to your app, run the following command at the root of your `web` app:

```bash
pnpm dlx shadcn@latest add button -c apps/web
```

This will place the ui components in the `packages/ui/src/components` directory.

## Using components

To use the components in your app, import them from the `ui` package.

```tsx
import { Button } from "@workspace/ui/components/button";
```

