import type { LucideIcon } from "lucide-react";
import { cn } from "../../lib/utils/cn";

type MetricCardProps = {
  label: string;
  value: string;
  helper: string;
  icon: LucideIcon;
  tone?: "cyan" | "emerald" | "amber" | "danger";
};

const tones = {
  cyan: "text-cyan bg-cyan/10 border-cyan/20",
  emerald: "text-emerald bg-emerald/10 border-emerald/20",
  amber: "text-amber bg-amber/10 border-amber/20",
  danger: "text-danger bg-danger/10 border-danger/20",
};

export function MetricCard({ label, value, helper, icon: Icon, tone = "cyan" }: MetricCardProps) {
  return (
    <div className="glass-panel rounded-lg p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">{label}</p>
          <p className="mt-2 text-3xl font-semibold tracking-normal text-white">{value}</p>
        </div>
        <div className={cn("rounded-lg border p-2.5", tones[tone])}>
          <Icon size={20} />
        </div>
      </div>
      <p className="mt-4 text-sm text-slate-400">{helper}</p>
    </div>
  );
}
