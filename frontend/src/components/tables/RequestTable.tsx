import { Link } from "react-router-dom";
import { erasureRequests } from "../../data/requests.sample";
import { RiskBadge } from "../common/RiskBadge";
import { StatusBadge } from "../common/StatusBadge";

export function RequestTable() {
  return (
    <div className="glass-panel overflow-hidden rounded-lg">
      <div className="border-b border-line/80 px-5 py-4">
        <h2 className="text-lg font-semibold text-white">Active Erasure Queue</h2>
        <p className="text-sm text-slate-400">Requests ranked by SLA pressure and data-risk exposure</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[880px] text-left text-sm">
          <thead className="bg-slate-950/30 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-3">Request</th>
              <th className="px-5 py-3">Principal</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3">Risk</th>
              <th className="px-5 py-3">Systems</th>
              <th className="px-5 py-3">Recommendation</th>
              <th className="px-5 py-3">SLA</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line/70">
            {erasureRequests.map((request) => (
              <tr key={request.id} className="transition hover:bg-cyan/5">
                <td className="px-5 py-4 font-semibold text-cyan">
                  <Link to={`/requests/${request.id}`}>{request.id}</Link>
                </td>
                <td className="px-5 py-4">
                  <div className="font-medium text-white">{request.principal}</div>
                  <div className="text-xs text-slate-500">{request.email}</div>
                </td>
                <td className="px-5 py-4"><StatusBadge status={request.status} /></td>
                <td className="px-5 py-4"><RiskBadge risk={request.risk} /></td>
                <td className="px-5 py-4 text-slate-300">{request.systemsFound} systems</td>
                <td className="px-5 py-4 text-slate-300">{request.recommendation} · {request.confidence}%</td>
                <td className="px-5 py-4 text-slate-300">{request.slaHoursLeft}h left</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
