import { cn } from "../../lib/utils/cn";
import type { RequestStatus } from "../../types/request";
import { statusLabel } from "../../lib/formatters/status";

const styles: Record<RequestStatus, string> = {
  verified: "border-cyan/30 bg-cyan/10 text-cyan",
  discovering: "border-cyan/30 bg-cyan/10 text-cyan",
  approval_required: "border-amber/40 bg-amber/10 text-amber",
  erasing: "border-cyan/30 bg-cyan/10 text-cyan",
  retained: "border-slate-400/30 bg-slate-400/10 text-slate-200",
  complete: "border-emerald/30 bg-emerald/10 text-emerald",
  legal_hold: "border-danger/40 bg-danger/10 text-danger",
};

export function StatusBadge({ status }: { status: RequestStatus }) {
  return (
    <span className={cn("rounded-full border px-2.5 py-1 text-xs font-semibold", styles[status])}>
      {statusLabel[status]}
    </span>
  );
}
