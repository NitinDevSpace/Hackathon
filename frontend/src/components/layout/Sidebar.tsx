import { NavLink } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { navigation } from "../../config/navigation";
import { cn } from "../../lib/utils/cn";
import { useAuthStore } from "../../stores/authStore";

export function Sidebar() {
  const role = useAuthStore((state) => state.user?.role);
  const visibleNavigation = navigation.filter((item) => !item.roles || (role && item.roles.includes(role)));

  return (
    <aside className="hidden w-72 shrink-0 border-r border-line/80 bg-ink/70 p-5 backdrop-blur-xl lg:block">
      <div className="mb-8 flex items-center gap-3">
        <div className="rounded-lg border border-cyan/30 bg-cyan/10 p-2 text-cyan shadow-glow">
          <ShieldCheck size={24} />
        </div>
        <div>
          <p className="text-sm font-semibold text-white">DPDP Guardian</p>
          <p className="text-xs text-slate-500">Agentic Erasure Ops</p>
        </div>
      </div>
      <nav className="space-y-1">
        {visibleNavigation.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-400 transition",
                "hover:bg-white/5 hover:text-white",
                isActive && "bg-cyan/10 text-cyan ring-1 ring-cyan/20",
              )
            }
          >
            <item.icon size={18} />
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
