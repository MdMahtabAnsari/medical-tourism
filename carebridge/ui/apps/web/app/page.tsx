import Link from "next/link";
import { WorkspacePage } from "@carebridge/ui/templates/workspace";
import { Metric } from "@carebridge/ui/molecules/metric";
import { resource } from "../features/records/model";
import { List } from "../features/records/list";
export default function Home() {
  return (
    <WorkspacePage
      actions={<Link className="font-medium text-primary hover:underline" href="/crm">View CRM pipeline →</Link>}
      title="Operations overview"
      description="Explore the sample records by module. Counts reflect the original demo dataset."
    >
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {["patients", "cases", "appointments", "invoices"]
          .map(resource)
          .map((m) => (
            <Link href={"/" + m.slug} key={m.slug}>
              <Metric label={m.title} value={m.rows.length} />
            </Link>
          ))}
      </div>
      <h2 className="text-lg font-semibold">Tasks and reminders</h2>
      <List resource={resource("tasks")} />
    </WorkspacePage>
  );
}
