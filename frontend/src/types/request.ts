export type RequestStatus =
  | "verified"
  | "discovering"
  | "approval_required"
  | "erasing"
  | "retained"
  | "complete"
  | "legal_hold";

export type RiskLevel = "low" | "medium" | "high" | "critical";

export type ErasureRequest = {
  id: string;
  principal: string;
  email: string;
  department: string;
  status: RequestStatus;
  risk: RiskLevel;
  slaHoursLeft: number;
  systemsFound: number;
  recordsFound: number;
  recommendation: "Erase" | "Retain" | "Defer" | "Legal Hold";
  confidence: number;
};

export type AuditEvent = {
  id: string;
  time: string;
  actor: string;
  action: string;
  detail: string;
};
