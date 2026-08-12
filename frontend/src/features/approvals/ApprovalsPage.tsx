import { PageHeader } from "../../components/common/PageHeader";
import { RequestTable } from "../../components/tables/RequestTable";

export function ApprovalsPage() {
  return (
    <>
      <PageHeader eyebrow="Human Control" title="Approval workbench" description="Approve high-confidence erasures, retain legally required records, defer ambiguous cases, or place legal holds." />
      <RequestTable />
    </>
  );
}
