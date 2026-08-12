import { PageHeader } from "../../components/common/PageHeader";
import { apiRoot, env } from "../../config/env";

export function SettingsPage() {
  return (
    <>
      <PageHeader eyebrow="Admin Configuration" title="System settings" description="Manage secure runtime connection details, timeout policies, and compliance workspace preferences." />
      <div className="glass-panel rounded-lg p-5">
        <dl className="grid gap-4 md:grid-cols-2">
          <div><dt className="text-sm text-slate-500">App name</dt><dd className="mt-1 font-semibold text-white">{env.appName}</dd></div>
          <div><dt className="text-sm text-slate-500">Service endpoint</dt><dd className="mt-1 break-all font-semibold text-cyan">{apiRoot}</dd></div>
          <div><dt className="text-sm text-slate-500">Data source</dt><dd className="mt-1 font-semibold text-white">{env.dataSource}</dd></div>
          <div><dt className="text-sm text-slate-500">Timeout</dt><dd className="mt-1 font-semibold text-white">{env.apiTimeoutMs}ms</dd></div>
        </dl>
      </div>
    </>
  );
}
