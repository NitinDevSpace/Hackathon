export function AICoreLoader() {
  return (
    <div className="flex min-h-[360px] items-center justify-center">
      <div className="relative flex h-40 w-40 items-center justify-center">
        <span className="absolute h-28 w-28 rounded-full border border-cyan/20" style={{ animation: "scan-ring 2.2s infinite" }} />
        <span className="absolute h-28 w-28 rounded-full border border-emerald/20" style={{ animation: "scan-ring 2.2s infinite 0.8s" }} />
        <div className="scan-grid absolute inset-0 rounded-full opacity-40" />
        <div className="relative h-16 w-16 rounded-full border border-cyan/50 bg-cyan/15 shadow-glow" style={{ animation: "core-pulse 1.8s ease-in-out infinite" }}>
          <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan" />
        </div>
        <p className="absolute -bottom-10 whitespace-nowrap text-sm font-medium text-slate-300">
          Initializing secure AI workspace
        </p>
      </div>
    </div>
  );
}
