import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, DatabaseZap, ShieldAlert } from "lucide-react";
import { MetricCard } from "../../components/common/MetricCard";
import { PageHeader } from "../../components/common/PageHeader";
import { PostureChart } from "../../components/charts/PostureChart";
import { RequestTable } from "../../components/tables/RequestTable";
import { auditEvents } from "../../data/requests.sample";

export function DashboardPage() {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      <PageHeader
        eyebrow="AI Privacy Command Center"
        title="Agentic DPDP erasure operations"
        description="Discover personal data, explain retention decisions, approve erasure safely, and maintain audit-ready evidence across enterprise systems."
      />

      <section className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Compliance posture" value="91%" helper="DPDP readiness score after latest scans" icon={CheckCircle2} tone="emerald" />
        <MetricCard label="Open requests" value="47" helper="12 need human approval today" icon={ShieldAlert} tone="cyan" />
        <MetricCard label="High-risk locations" value="18" helper="Unstructured PII requires review" icon={AlertTriangle} tone="danger" />
        <MetricCard label="Systems monitored" value="32" helper="HRMS, CRM, file shares, laptops, mailboxes" icon={DatabaseZap} tone="amber" />
      </section>

      <section className="mb-6 grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <PostureChart />
        <div className="glass-panel overflow-hidden rounded-lg">
          <div className="scan-grid relative min-h-80 p-5">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan to-transparent" />
            <h2 className="text-lg font-semibold text-white">Live Agent Activity</h2>
            <p className="mt-1 text-sm text-slate-400">Discovery, policy, erasure, and evidence agents</p>
            <div className="mt-8 flex justify-center">
              <div className="relative h-36 w-36">
                <span className="absolute inset-0 rounded-full border border-cyan/20" style={{ animation: "scan-ring 2.4s infinite" }} />
                <span className="absolute inset-4 rounded-full border border-emerald/20" style={{ animation: "scan-ring 2.4s infinite 0.75s" }} />
                <div className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/40 bg-cyan/15 shadow-glow" />
                <div className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan" />
              </div>
            </div>
            <div className="mt-5 grid gap-3">
              {["Identity graph matched", "Retention exceptions detected", "Evidence packet generated"].map((item) => (
                <div key={item} className="rounded-lg border border-line/80 bg-ink/55 px-4 py-3 text-sm text-slate-300">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mb-6">
        <RequestTable />
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {auditEvents.map((event) => (
          <div key={event.id} className="glass-panel rounded-lg p-5">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>{event.actor}</span>
              <span>{event.time}</span>
            </div>
            <h3 className="mt-3 font-semibold text-white">{event.action}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">{event.detail}</p>
          </div>
        ))}
      </section>
    </motion.div>
  );
}
