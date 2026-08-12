const booleanFromEnv = (value: string | undefined, fallback: boolean) => {
  if (value === undefined) return fallback;
  return value.toLowerCase() === "true";
};

const numberFromEnv = (value: string | undefined, fallback: number) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

export const env = {
  appName: import.meta.env.VITE_APP_NAME ?? "DPDP Erasure Assistant",
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000",
  apiVersion: import.meta.env.VITE_API_VERSION ?? "v1",
  apiTimeoutMs: numberFromEnv(import.meta.env.VITE_API_TIMEOUT_MS, 30000),
  dataSource: import.meta.env.VITE_DATA_SOURCE ?? "sample",
  enableAuditExport: booleanFromEnv(import.meta.env.VITE_ENABLE_AUDIT_EXPORT, true),
};

export const apiRoot = `${env.apiBaseUrl.replace(/\/$/, "")}/api/${env.apiVersion}`;
