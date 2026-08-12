export type DiscoveryTarget = {
  name: string;
  type: "Database" | "File Share" | "Mailbox" | "CRM" | "Endpoint" | "HRMS";
  status: "Healthy" | "Scanning" | "Needs Review" | "Blocked";
  matches: number;
  confidence: number;
};

export type DataLocation = {
  system: string;
  owner: string;
  category: string;
  records: number;
  retention: string;
  risk: "low" | "medium" | "high" | "critical";
};
