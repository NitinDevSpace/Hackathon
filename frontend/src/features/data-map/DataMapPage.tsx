import { PageHeader } from "../../components/common/PageHeader";
import { RiskBadge } from "../../components/common/RiskBadge";
import { dataLocations } from "../../data/discovery.sample";

export function DataMapPage() {
  return (
    <>
      <PageHeader eyebrow="Personal Data Inventory" title="Enterprise data map" description="Understand where personal data lives, who owns it, how long it must be retained, and where risk concentrates." />
      <div className="glass-panel overflow-hidden rounded-lg">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-slate-950/30 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-3">System</th>
              <th className="px-5 py-3">Owner</th>
              <th className="px-5 py-3">Category</th>
              <th className="px-5 py-3">Records</th>
              <th className="px-5 py-3">Retention</th>
              <th className="px-5 py-3">Risk</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line/70">
            {dataLocations.map((location) => (
              <tr key={location.system}>
                <td className="px-5 py-4 font-semibold text-white">{location.system}</td>
                <td className="px-5 py-4 text-slate-300">{location.owner}</td>
                <td className="px-5 py-4 text-slate-300">{location.category}</td>
                <td className="px-5 py-4 text-slate-300">{location.records.toLocaleString()}</td>
                <td className="px-5 py-4 text-slate-300">{location.retention}</td>
                <td className="px-5 py-4"><RiskBadge risk={location.risk} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
