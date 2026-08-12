import {
  Activity,
  ClipboardCheck,
  DatabaseZap,
  FileClock,
  Gauge,
  GitBranch,
  LockKeyhole,
  ScrollText,
  Settings,
  ShieldCheck,
} from "lucide-react";
import { routes } from "./routes";

export const navigation = [
  { label: "Dashboard", path: routes.dashboard, icon: Gauge },
  { label: "Requests", path: routes.requests, icon: ClipboardCheck },
  { label: "Discovery", path: routes.discovery, icon: Activity },
  { label: "Data Map", path: routes.dataMap, icon: DatabaseZap },
  { label: "Policy Rules", path: routes.policyRules, icon: GitBranch, roles: ["Admin"] },
  { label: "Approvals", path: routes.approvals, icon: ShieldCheck, roles: ["Admin", "Privacy Officer"] },
  { label: "Audit", path: routes.audit, icon: FileClock, roles: ["Admin", "Auditor"] },
  { label: "Reports", path: routes.reports, icon: ScrollText, roles: ["Admin", "Executive", "Auditor"] },
  { label: "Settings", path: routes.settings, icon: Settings, roles: ["Admin"] },
  { label: "Access Control", path: routes.settings, icon: LockKeyhole, roles: ["Admin"] },
];
