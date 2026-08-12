import type { ReactElement } from "react";
import { Navigate } from "react-router-dom";
import { useAuthStore, type UserRole } from "../../stores/authStore";
import { routes } from "../../config/routes";

type RequireRoleProps = {
  allowed: UserRole[];
  children: ReactElement;
};

export function RequireRole({ allowed, children }: RequireRoleProps) {
  const user = useAuthStore((state) => state.user);

  if (!user) return <Navigate to={routes.signIn} replace />;
  if (!allowed.includes(user.role)) return <Navigate to={routes.dashboard} replace />;

  return children;
}

export function RequireAuth({ children }: { children: ReactElement }) {
  const user = useAuthStore((state) => state.user);

  if (!user) return <Navigate to={routes.signIn} replace />;

  return children;
}
