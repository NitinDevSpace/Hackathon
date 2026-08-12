import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { PageHeader } from "../../components/common/PageHeader";
import { outcomeMix } from "../../data/dashboard.sample";

const colors = ["#32d583", "#18d5ff", "#fdb022", "#f97066"];

export function ReportsPage() {
  return (
    <>
      <PageHeader eyebrow="Leadership Reporting" title="Compliance reports" description="Summarize erasure outcomes, SLA health, retention exceptions, risk trends, and evidence readiness." />
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="glass-panel h-80 rounded-lg p-5">
          <h2 className="text-lg font-semibold text-white">Outcome Mix</h2>
          <ResponsiveContainer width="100%" height="86%">
            <PieChart>
              <Pie data={outcomeMix} dataKey="value" nameKey="name" innerRadius={62} outerRadius={98}>
                {outcomeMix.map((entry, index) => <Cell key={entry.name} fill={colors[index]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "#0c1728", border: "1px solid #22324a", borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="glass-panel rounded-lg p-5">
          <h2 className="text-lg font-semibold text-white">Executive Summary</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {["94% SLA adherence", "18 retention exceptions", "32 connected systems", "11 evidence packets exported"].map((item) => (
              <div key={item} className="rounded-lg border border-line bg-ink/45 p-5 text-lg font-semibold text-white">{item}</div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
