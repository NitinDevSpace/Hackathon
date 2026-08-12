import { useMemo, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { PageHeader } from "../../components/common/PageHeader";

type PolicyAction = "Erase" | "Retain" | "Legal Hold" | "Defer";

type PolicyRule = {
  id: string;
  title: string;
  detail: string;
  action: PolicyAction;
  retentionDays: number;
  active: boolean;
};

const initialRules: PolicyRule[] = [
  { id: "POL-101", title: "Consent withdrawn", detail: "Erase eligible personal data unless a legal retention rule applies.", action: "Erase", retentionDays: 0, active: true },
  { id: "POL-102", title: "Payroll and tax data", detail: "Retain statutory employment and tax records for the required retention period.", action: "Retain", retentionDays: 2555, active: true },
  { id: "POL-103", title: "Active dispute", detail: "Suspend erasure until legal hold is released by the authorized reviewer.", action: "Legal Hold", retentionDays: 0, active: true },
  { id: "POL-104", title: "Ambiguous identity match", detail: "Defer execution and request additional verification before any deletion action.", action: "Defer", retentionDays: 14, active: true },
];

export function PolicyRulesPage() {
  const [rules, setRules] = useState(initialRules);
  const [editingRuleId, setEditingRuleId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Omit<PolicyRule, "id">>({
    title: "",
    detail: "",
    action: "Erase",
    retentionDays: 0,
    active: true,
  });

  const activeCount = useMemo(() => rules.filter((rule) => rule.active).length, [rules]);

  const resetDraft = () => {
    setEditingRuleId(null);
    setDraft({ title: "", detail: "", action: "Erase", retentionDays: 0, active: true });
  };

  const saveRule = () => {
    if (!draft.title.trim() || !draft.detail.trim()) return;

    if (editingRuleId) {
      setRules((current) => current.map((rule) => rule.id === editingRuleId ? { ...rule, ...draft } : rule));
      resetDraft();
      return;
    }

    setRules((current) => [
      {
        id: `POL-${String(100 + current.length + 1).padStart(3, "0")}`,
        ...draft,
      },
      ...current,
    ]);
    resetDraft();
  };

  const editRule = (rule: PolicyRule) => {
    setEditingRuleId(rule.id);
    setDraft({
      title: rule.title,
      detail: rule.detail,
      action: rule.action,
      retentionDays: rule.retentionDays,
      active: rule.active,
    });
  };

  return (
    <>
      <PageHeader eyebrow="Admin Governance" title="Policy rule administration" description="Create, update, disable, or remove DPDP erasure and retention policies as regulations and business rules evolve." />

      <section className="mb-6 grid gap-4 md:grid-cols-3">
        <div className="glass-panel rounded-lg p-5">
          <p className="text-sm text-slate-400">Total policies</p>
          <p className="mt-2 text-3xl font-semibold text-white">{rules.length}</p>
        </div>
        <div className="glass-panel rounded-lg p-5">
          <p className="text-sm text-slate-400">Active policies</p>
          <p className="mt-2 text-3xl font-semibold text-emerald">{activeCount}</p>
        </div>
        <div className="glass-panel rounded-lg p-5">
          <p className="text-sm text-slate-400">Admin controls</p>
          <p className="mt-2 text-lg font-semibold text-cyan">Enabled</p>
        </div>
      </section>

      <section className="mb-6 glass-panel rounded-lg p-5">
        <h2 className="text-lg font-semibold text-white">{editingRuleId ? "Edit Policy" : "Add Policy"}</h2>
        <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1fr_auto]">
          <input
            className="rounded-lg border border-line bg-ink/60 px-4 py-3 text-sm text-white outline-none focus:border-cyan"
            placeholder="Policy name"
            value={draft.title}
            onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))}
          />
          <select
            className="rounded-lg border border-line bg-ink/60 px-4 py-3 text-sm text-white outline-none focus:border-cyan"
            value={draft.action}
            onChange={(event) => setDraft((current) => ({ ...current, action: event.target.value as PolicyAction }))}
          >
            <option>Erase</option>
            <option>Retain</option>
            <option>Legal Hold</option>
            <option>Defer</option>
          </select>
          <input
            className="rounded-lg border border-line bg-ink/60 px-4 py-3 text-sm text-white outline-none focus:border-cyan"
            min={0}
            type="number"
            value={draft.retentionDays}
            onChange={(event) => setDraft((current) => ({ ...current, retentionDays: Number(event.target.value) }))}
          />
        </div>
        <textarea
          className="mt-4 min-h-24 w-full rounded-lg border border-line bg-ink/60 px-4 py-3 text-sm text-white outline-none focus:border-cyan"
          placeholder="Policy decision logic"
          value={draft.detail}
          onChange={(event) => setDraft((current) => ({ ...current, detail: event.target.value }))}
        />
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-sm text-slate-300">
            <input
              checked={draft.active}
              className="h-4 w-4 accent-cyan"
              type="checkbox"
              onChange={(event) => setDraft((current) => ({ ...current, active: event.target.checked }))}
            />
            Active policy
          </label>
          <button className="inline-flex items-center gap-2 rounded-lg bg-cyan px-4 py-2 text-sm font-semibold text-ink" onClick={saveRule}>
            <Plus size={16} /> {editingRuleId ? "Save Changes" : "Add Policy"}
          </button>
          {editingRuleId && (
            <button className="rounded-lg border border-line px-4 py-2 text-sm font-semibold text-slate-200" onClick={resetDraft}>
              Cancel
            </button>
          )}
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        {rules.map((rule) => (
          <div key={rule.id} className="glass-panel rounded-lg p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-slate-500">{rule.id}</p>
                <h2 className="mt-1 font-semibold text-white">{rule.title}</h2>
              </div>
              <span className="rounded-full border border-cyan/25 bg-cyan/10 px-3 py-1 text-xs font-semibold text-cyan">{rule.action}</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-400">{rule.detail}</p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <span className="text-xs text-slate-500">
                {rule.retentionDays === 0 ? "Immediate decision" : `${rule.retentionDays} day retention window`} · {rule.active ? "Active" : "Disabled"}
              </span>
              <div className="flex gap-2">
                <button className="rounded-lg border border-line p-2 text-slate-300 hover:text-white" aria-label={`Edit ${rule.title}`} onClick={() => editRule(rule)}>
                  <Pencil size={16} />
                </button>
                <button
                  className="rounded-lg border border-danger/30 p-2 text-danger hover:bg-danger/10"
                  aria-label={`Remove ${rule.title}`}
                  onClick={() => setRules((current) => current.filter((item) => item.id !== rule.id))}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
