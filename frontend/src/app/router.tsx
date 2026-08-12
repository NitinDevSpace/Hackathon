import { Navigate, Route, Routes } from "react-router-dom";
import { RequireAuth, RequireRole } from "../components/auth/RequireRole";
import { AppShell } from "../components/layout/AppShell";
import { SignInPage } from "../features/auth/SignInPage";
import { DashboardPage } from "../features/dashboard/DashboardPage";
import { RequestsPage } from "../features/requests/RequestsPage";
import { RequestDetailPage } from "../features/requests/RequestDetailPage";
import { DiscoveryPage } from "../features/discovery/DiscoveryPage";
import { DataMapPage } from "../features/data-map/DataMapPage";
import { PolicyRulesPage } from "../features/policy-rules/PolicyRulesPage";
import { ApprovalsPage } from "../features/approvals/ApprovalsPage";
import { AuditPage } from "../features/audit/AuditPage";
import { ReportsPage } from "../features/reports/ReportsPage";
import { SettingsPage } from "../features/settings/SettingsPage";
import { routes } from "../config/routes";

export function AppRouter() {
  return (
    <Routes>
      <Route path={routes.signIn} element={<SignInPage />} />
      <Route element={<RequireAuth><AppShell /></RequireAuth>}>
        <Route path={routes.dashboard} element={<DashboardPage />} />
        <Route path={routes.requests} element={<RequestsPage />} />
        <Route path={routes.requestDetail} element={<RequestDetailPage />} />
        <Route path={routes.discovery} element={<DiscoveryPage />} />
        <Route path={routes.dataMap} element={<DataMapPage />} />
        <Route path={routes.policyRules} element={<RequireRole allowed={["Admin"]}><PolicyRulesPage /></RequireRole>} />
        <Route path={routes.approvals} element={<RequireRole allowed={["Admin", "Privacy Officer"]}><ApprovalsPage /></RequireRole>} />
        <Route path={routes.audit} element={<RequireRole allowed={["Admin", "Auditor"]}><AuditPage /></RequireRole>} />
        <Route path={routes.reports} element={<RequireRole allowed={["Admin", "Executive", "Auditor"]}><ReportsPage /></RequireRole>} />
        <Route path={routes.settings} element={<RequireRole allowed={["Admin"]}><SettingsPage /></RequireRole>} />
      </Route>
      <Route path="*" element={<Navigate to={routes.dashboard} replace />} />
    </Routes>
  );
}
