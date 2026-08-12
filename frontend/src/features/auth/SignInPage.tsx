import { useNavigate } from "react-router-dom";
import { ShieldCheck, UserCog, UserRoundCheck } from "lucide-react";
import { useAuthStore, type UserRole } from "../../stores/authStore";
import { routes } from "../../config/routes";

const roles: Array<{ role: UserRole; description: string }> = [
  { role: "Admin", description: "Manage policies, access, settings, approvals, and compliance operations." },
  { role: "Privacy Officer", description: "Review erasure requests, evidence, approvals, and execution outcomes." },
  { role: "Auditor", description: "Inspect immutable evidence, audit history, and compliance reports." },
  { role: "Executive", description: "View posture, trends, SLA health, and leadership reports." },
];

export function SignInPage() {
  const signIn = useAuthStore((state) => state.signIn);
  const navigate = useNavigate();

  const handleSignIn = (role: UserRole) => {
    signIn(role);
    navigate(routes.dashboard);
  };

  return (
    <main className="scan-grid flex min-h-screen items-center justify-center px-4 py-10">
      <section className="glass-panel w-full max-w-5xl rounded-lg p-6 md:p-8">
        <div className="mb-8 flex items-center gap-4">
          <div className="rounded-lg border border-cyan/30 bg-cyan/10 p-3 text-cyan shadow-glow">
            <ShieldCheck size={30} />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan">Secure Workspace</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">Sign in to DPDP Guardian</h1>
            <p className="mt-2 text-sm text-slate-400">Choose your workspace role to access the right compliance tools.</p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {roles.map((item) => (
            <button
              key={item.role}
              className="rounded-lg border border-line bg-ink/55 p-5 text-left transition hover:border-cyan/50 hover:bg-cyan/10"
              onClick={() => handleSignIn(item.role)}
            >
              <div className="mb-4 inline-flex rounded-lg border border-cyan/25 bg-cyan/10 p-2 text-cyan">
                {item.role === "Admin" ? <UserCog size={22} /> : <UserRoundCheck size={22} />}
              </div>
              <h2 className="text-lg font-semibold text-white">{item.role}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">{item.description}</p>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
