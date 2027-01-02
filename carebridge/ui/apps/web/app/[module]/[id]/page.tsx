import Link from "next/link";
import { notFound } from "next/navigation";
import { WorkspacePage } from "@carebridge/ui/templates/workspace";
import { RecordSummary } from "@carebridge/ui/organisms/record-summary";
import { Button } from "@carebridge/ui/atoms/index";
import { resource, resources } from "../../../features/records/model";
import { TaskAction } from "../../../features/records/task-action";
export function generateStaticParams() { return resources.flatMap(m=>m.rows.map(r=>({module:m.slug,id:r.id}))) }
export default async function Details({
  params,
}: {
  params: Promise<{ module: string; id: string }>;
}) {
  const { module: slug, id } = await params,
    m = resource(slug),
    row = m.rows.find((r) => r.id === id);
  if (!row) notFound();
  return (
    <WorkspacePage
      title={row.name || id}
      description={m.title + " · " + id}
      actions={
        <Button variant="outline" asChild>
          <Link href={"/" + slug}>Back to {m.title}</Link>
        </Button>
      }
    >
      {slug === "tasks" ? (
        <TaskAction row={row} columns={m.columns} />
      ) : (
        <RecordSummary record={row} columns={m.columns} />
      )}
    </WorkspacePage>
  );
}
