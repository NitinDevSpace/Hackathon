import { create } from "zustand";

export type UserRole = "Admin" | "Privacy Officer" | "Auditor" | "Executive";

type User = {
  name: string;
  email: string;
  role: UserRole;
};

type AuthState = {
  user: User | null;
  signIn: (role: UserRole) => void;
  signOut: () => void;
};

const userByRole: Record<UserRole, User> = {
  Admin: { name: "Nitin Sharma", email: "admin@ymsli.example", role: "Admin" },
  "Privacy Officer": { name: "Aisha Menon", email: "privacy@ymsli.example", role: "Privacy Officer" },
  Auditor: { name: "Ravi Kulkarni", email: "audit@ymsli.example", role: "Auditor" },
  Executive: { name: "Meera Shah", email: "exec@ymsli.example", role: "Executive" },
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  signIn: (role) => set({ user: userByRole[role] }),
  signOut: () => set({ user: null }),
}));
