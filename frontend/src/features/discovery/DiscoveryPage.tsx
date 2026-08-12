import { PageHeader } from "../../components/common/PageHeader";
import { discoveryTargets } from "../../data/discovery.sample";

export function DiscoveryPage() {
  return (
    <>
      <PageHeader eyebrow="Agentic Discovery" title="System scan console" description="Monitor AI agents as they find personal data across structured and unstructured enterprise locations." />
      <div className="grid gap-4 lg:grid-cols-2">
        {discoveryTargets.map((target) => (
          <div key={target.name} className="glass-panel rounded-lg p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-lg font-semibold text-white">{target.name}</p>
                <p className="mt-1 text-sm text-slate-400">{target.type} · {target.matches} matches</p>
              </div>
              <span className="rounded-full border border-cyan/25 bg-cyan/10 px-3 py-1 text-xs font-semibold text-cyan">{target.status}</span>
            </div>
            <div className="mt-5 h-2 rounded-full bg-slate-800">
              <div className="h-2 rounded-full bg-cyan" style={{ width: `${target.confidence}%` }} />
            </div>
            <p className="mt-2 text-xs text-slate-500">{target.confidence}% identity confidence</p>
          </div>
        ))}
      </div>
    </>
  );
}
