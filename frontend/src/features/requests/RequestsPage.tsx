import { Filter, Plus } from "lucide-react";
import { PageHeader } from "../../components/common/PageHeader";
import { RequestTable } from "../../components/tables/RequestTable";

export function RequestsPage() {
  return (
    <>
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
        <PageHeader
          eyebrow="Request Operations"
          title="Erasure request queue"
          description="Track consent withdrawal, identity verification, agent discovery, approvals, and execution SLAs."
        />
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-2 rounded-lg border border-line bg-panel px-4 py-2 text-sm text-slate-200">
            <Filter size={16} /> Filters
          </button>
          <button className="inline-flex items-center gap-2 rounded-lg bg-cyan px-4 py-2 text-sm font-semibold text-ink">
            <Plus size={16} /> New Request
          </button>
        </div>
      </div>
      <RequestTable />
    </>
  );
}
