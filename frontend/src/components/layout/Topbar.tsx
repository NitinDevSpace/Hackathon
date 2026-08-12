import { Bell, LogOut, Search, UserRound } from "lucide-react";
import { useAuthStore } from "../../stores/authStore";

export function Topbar() {
  const { user, signOut } = useAuthStore();

  return (
    <header className="sticky top-0 z-20 border-b border-line/80 bg-ink/75 px-4 py-3 backdrop-blur-xl md:px-8">
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 flex-1 items-center gap-3 rounded-lg border border-line/80 bg-panel/70 px-3 py-2 text-slate-400 md:max-w-xl">
          <Search size={18} />
          <input
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
            placeholder="Search requests, systems, principals, evidence"
          />
        </div>
        <div className="hidden items-center gap-2 rounded-full border border-emerald/25 bg-emerald/10 px-3 py-2 text-sm text-emerald md:flex">
          <UserRound size={16} />
          {user?.name} · {user?.role}
        </div>
        <button className="rounded-lg border border-line/80 bg-panel p-2 text-slate-300 transition hover:text-white" aria-label="Notifications">
          <Bell size={18} />
        </button>
        <button className="rounded-lg border border-line/80 bg-panel p-2 text-slate-300 transition hover:text-white" aria-label="Sign out" onClick={signOut}>
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
}
