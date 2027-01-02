import Link from "next/link";
import { WorkspacePage } from "@carebridge/ui/templates/workspace";
import { Button } from "@carebridge/ui/atoms/index";
import { resources, resource } from "../../features/records/model";
import { List } from "../../features/records/list";
export function generateStaticParams() {
  return resources.map((m) => ({ module: m.slug }));
}
export default async function ListPage({
  params,
}: {
  params: Promise<{ module: string }>;
}) {
  const m = resource((await params).module);
  return (
    <WorkspacePage
      title={m.title}
      description={m.description}
      actions={
        m.slug === "leads" ? (
          <div className="flex gap-2"><Button asChild variant="outline"><Link href="/crm">Pipeline</Link></Button>
          <Button asChild>
            <Link href="/leads/new">New enquiry</Link>
          </Button></div>
        ) : null
      }
    >
      <List key={m.slug} resource={m} />
    </WorkspacePage>
  );
}
