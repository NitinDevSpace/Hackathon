import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { postureTrend } from "../../data/dashboard.sample";

export function PostureChart() {
  return (
    <div className="glass-panel h-80 rounded-lg p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Compliance Posture</h2>
          <p className="text-sm text-slate-400">DPDP readiness score against open risk</p>
        </div>
        <span className="rounded-full border border-emerald/30 bg-emerald/10 px-3 py-1 text-sm font-semibold text-emerald">
          +19% weekly
        </span>
      </div>
      <ResponsiveContainer width="100%" height="78%">
        <AreaChart data={postureTrend}>
          <defs>
            <linearGradient id="score" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#18d5ff" stopOpacity={0.55} />
              <stop offset="95%" stopColor="#18d5ff" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="name" stroke="#64748b" />
          <YAxis stroke="#64748b" />
          <Tooltip contentStyle={{ background: "#0c1728", border: "1px solid #22324a", borderRadius: 8 }} />
          <Area type="monotone" dataKey="score" stroke="#18d5ff" fill="url(#score)" strokeWidth={3} />
          <Area type="monotone" dataKey="risk" stroke="#f97066" fill="transparent" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
