import { PageHeader } from "../../components/common/PageHeader";
import { auditEvents } from "../../data/requests.sample";

export function AuditPage() {
  return (
    <>
      <PageHeader eyebrow="Evidence" title="Audit trail" description="A defensible history of discovery, decisioning, approvals, erasure execution, and downstream notifications." />
      <div className="glass-panel rounded-lg p-5">
        <div className="space-y-4">
          {auditEvents.concat(auditEvents).map((event, index) => (
            <div key={`${event.id}-${index}`} className="rounded-lg border border-line bg-ink/45 p-4">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>{event.actor}</span>
                <span>{event.time}</span>
              </div>
              <p className="mt-2 font-semibold text-white">{event.action}</p>
              <p className="mt-1 text-sm text-slate-400">{event.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
