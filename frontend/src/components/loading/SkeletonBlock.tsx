import { cn } from "../../lib/utils/cn";

export function SkeletonBlock({ className }: { className?: string }) {
  return (
    <div className={cn("relative overflow-hidden rounded-lg bg-slate-800/70", className)}>
      <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent" style={{ animation: "shimmer 1.5s infinite" }} />
    </div>
  );
}
