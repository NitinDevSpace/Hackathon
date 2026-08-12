import type { RequestStatus, RiskLevel } from "../../types/request";

export const statusLabel: Record<RequestStatus, string> = {
  verified: "Verified",
  discovering: "Discovering",
  approval_required: "Approval Required",
  erasing: "Erasing",
  retained: "Retained",
  complete: "Complete",
  legal_hold: "Legal Hold",
};

export const riskLabel: Record<RiskLevel, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
  critical: "Critical",
};
