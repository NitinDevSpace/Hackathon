export const endpoints = {
  dashboardSummary: "/dashboard/summary",
  erasureRequests: "/erasure-requests",
  erasureRequest: (requestId: string) => `/erasure-requests/${requestId}`,
  approveRequest: (requestId: string) => `/erasure-requests/${requestId}/approve`,
  discoveryScans: "/discovery/scans",
  dataMap: "/data-map",
  policyRules: "/policy-rules",
  auditEvents: "/audit-events",
  complianceReport: "/reports/compliance",
};
