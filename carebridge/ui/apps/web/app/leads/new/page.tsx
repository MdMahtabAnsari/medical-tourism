import Link from "next/link";
import { WorkspacePage } from "@carebridge/ui/templates/workspace";
import { EnquiryForm } from "../../../features/leads/enquiry-form";
export default function NewLead() {
  return (
    <WorkspacePage
      title="New enquiry"
      description="Use fictional data only. Drafts are stored in this browser tab."
      actions={<Link href="/leads">Cancel</Link>}
    >
      <EnquiryForm />
    </WorkspacePage>
  );
}
