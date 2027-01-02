import "./globals.css";
import { Shell } from "@carebridge/ui/templates/workspace";
import { Navigation } from "../components/navigation";
import { resources } from "../features/records/model";
export const metadata = { title: "CareBridge · Demo workspace" };
export default function Layout({ children }: { children: React.ReactNode }) {
  const items = [
    { title: "Overview", slug: "", group: "Workspace" },
    { title: "CRM pipeline", slug: "crm", group: "Workspace" },
    ...resources.map(({ slug, title, group }) => ({ slug, title, group })),
  ];
  return (
    <html lang="en">
      <body>
        <Shell navigation={<Navigation items={items} />}>
          <div className="mb-6 flex flex-wrap justify-between gap-2 border-b pb-4 text-sm text-muted-foreground">
            <span>CareBridge India / Operations</span>
            {process.env.NEXT_PUBLIC_BASE_PATH && <a className="underline" href="/">Return to CRM</a>}
            <span>Demo · Fictional records only</span>
          </div>
          {children}
        </Shell>
      </body>
    </html>
  );
}
