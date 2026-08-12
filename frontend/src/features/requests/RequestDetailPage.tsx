import { useParams } from "react-router-dom";
import { Check, FileCheck2, GitPullRequest, ShieldQuestion, Trash2 } from "lucide-react";
import { PageHeader } from "../../components/common/PageHeader";
import { RiskBadge } from "../../components/common/RiskBadge";
import { StatusBadge } from "../../components/common/StatusBadge";
import { erasureRequests, auditEvents } from "../../data/requests.sample";
import { dataLocations } from "../../data/discovery.sample";

export function RequestDetailPage() {
  const { requestId } = useParams();
  const request = erasureRequests.find((item) => item.id === requestId) ?? erasureRequests[0];

  return (
    <>
      <PageHeader
        eyebrow="Human-in-the-loop Review"
        title={`${request.id} · ${request.principal}`}
        description="Review AI discovery evidence, DPDP retention exceptions, recommended action, and approval controls before destructive execution."
      />
      <section className="mb-6 grid gap-4 lg:grid-cols-4">
        <div className="glass-panel rounded-lg p-5">
          <p className="text-sm text-slate-400">Status</p>
          <div className="mt-3"><StatusBadge status={request.status} /></div>
        </div>
        <div className="glass-panel rounded-lg p-5">
          <p className="text-sm text-slate-400">Risk</p>
          <div className="mt-3"><RiskBadge risk={request.risk} /></div>
        </div>
        <div className="glass-panel rounded-lg p-5">
          <p className="text-sm text-slate-400">Records found</p>
          <p className="mt-2 text-2xl font-semibold text-white">{request.recordsFound}</p>
        </div>
        <div className="glass-panel rounded-lg p-5">
          <p className="text-sm text-slate-400">AI confidence</p>
          <p className="mt-2 text-2xl font-semibold text-cyan">{request.confidence}%</p>
        </div>
      </section>

      <section className="mb-6 grid gap-6 xl:grid-cols-[1fr_0.72fr]">
        <div className="glass-panel rounded-lg p-5">
          <h2 className="text-lg font-semibold text-white">DPDP Decision Matrix</h2>
          <div className="mt-4 grid gap-3">
            {dataLocations.slice(0, 4).map((location) => (
              <div key={location.system} className="grid gap-3 rounded-lg border border-line bg-ink/45 p-4 md:grid-cols-[1fr_auto]">
                <div>
                  <p className="font-semibold text-white">{location.system}</p>
                  <p className="mt-1 text-sm text-slate-400">{location.category} · {location.retention}</p>
                </div>
                <RiskBadge risk={location.risk} />
              </div>
            ))}
          </div>
        </div>
        <div className="glass-panel rounded-lg p-5">
          <h2 className="text-lg font-semibold text-white">Approval Actions</h2>
          <div className="mt-4 grid gap-3">
            {[
              { icon: Trash2, label: "Approve Erasure", tone: "bg-cyan text-ink" },
              { icon: FileCheck2, label: "Retain Required Records", tone: "border border-line text-slate-200" },
              { icon: ShieldQuestion, label: "Place Legal Hold", tone: "border border-danger/30 text-danger" },
              { icon: GitPullRequest, label: "Request More Discovery", tone: "border border-amber/30 text-amber" },
            ].map((action) => (
              <button key={action.label} className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold ${action.tone}`}>
                <action.icon size={17} /> {action.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="glass-panel rounded-lg p-5">
        <h2 className="text-lg font-semibold text-white">Evidence Timeline</h2>
        <div className="mt-5 space-y-4">
          {auditEvents.map((event) => (
            <div key={event.id} className="flex gap-4">
              <div className="mt-1 rounded-full border border-emerald/30 bg-emerald/10 p-1 text-emerald"><Check size={14} /></div>
              <div>
                <p className="font-medium text-white">{event.action}</p>
                <p className="text-sm text-slate-400">{event.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
