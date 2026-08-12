import { cn } from "../../lib/utils/cn";
import type { RiskLevel } from "../../types/request";
import { riskLabel } from "../../lib/formatters/status";

const styles: Record<RiskLevel, string> = {
  low: "border-emerald/30 bg-emerald/10 text-emerald",
  medium: "border-cyan/30 bg-cyan/10 text-cyan",
  high: "border-amber/40 bg-amber/10 text-amber",
  critical: "border-danger/40 bg-danger/10 text-danger",
};

export function RiskBadge({ risk }: { risk: RiskLevel }) {
  return (
    <span className={cn("rounded-full border px-2.5 py-1 text-xs font-semibold", styles[risk])}>
      {riskLabel[risk]}
    </span>
  );
}
