import Link from "next/link";
import { Plus, List } from "lucide-react";
import { Button } from "@carebridge/ui/atoms/index";
import { WorkspacePage } from "@carebridge/ui/templates/workspace";
import { Pipeline } from "../../features/leads/pipeline";
import { resource } from "../../features/records/model";

export default function CRM() {
  return <WorkspacePage title="Enquiry pipeline" description="Track enquiries from first contact to conversion."
    actions={<div className="flex flex-wrap gap-2">
      <Button asChild variant="outline"><Link href="/leads"><List/>List view</Link></Button>
      <Button asChild><Link href="/leads/new"><Plus/>New enquiry</Link></Button>
    </div>}>
    <Pipeline resource={resource("leads")}/>
  </WorkspacePage>;
}
