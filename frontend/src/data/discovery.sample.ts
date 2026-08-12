import type { DataLocation, DiscoveryTarget } from "../types/discovery";

export const discoveryTargets: DiscoveryTarget[] = [
  { name: "HR Core", type: "HRMS", status: "Healthy", matches: 42, confidence: 98 },
  { name: "Finance Ledger", type: "Database", status: "Needs Review", matches: 18, confidence: 86 },
  { name: "Salesforce CRM", type: "CRM", status: "Scanning", matches: 73, confidence: 91 },
  { name: "Shared Drive", type: "File Share", status: "Scanning", matches: 206, confidence: 79 },
  { name: "Executive Mailbox", type: "Mailbox", status: "Blocked", matches: 7, confidence: 64 },
  { name: "Employee Laptop Fleet", type: "Endpoint", status: "Healthy", matches: 126, confidence: 92 },
];

export const dataLocations: DataLocation[] = [
  { system: "CRM", owner: "Sales Ops", category: "Contact and consent", records: 18540, retention: "Erase on withdrawal", risk: "high" },
  { system: "Payroll", owner: "Finance", category: "Statutory employment", records: 9240, retention: "Retain 7 years", risk: "medium" },
  { system: "Support Desk", owner: "CX", category: "Tickets and attachments", records: 31220, retention: "Review after closure", risk: "critical" },
  { system: "Shared Drive", owner: "All departments", category: "Unstructured PII", records: 4800, retention: "Classify first", risk: "critical" },
  { system: "Access Logs", owner: "Security", category: "Security telemetry", records: 90200, retention: "Retain by policy", risk: "low" },
];
