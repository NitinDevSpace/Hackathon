# DPDP Agentic Personal-Data Erasure & Compliance Assistant - Frontend Plan

This README is the initial frontend blueprint for the hackathon project. It documents what will be created before implementation starts. After this file is created, it should not be edited unless explicitly requested.

## Product Goal

Build a professional, reliable, cybersecurity-themed frontend for an agentic AI assistant that helps privacy/compliance teams manage DPDP-aligned personal-data erasure workflows.

The frontend should make it clear that the system can:

- Accept and track erasure requests from data principals.
- Verify identity and consent-withdrawal context.
- Discover personal data across local machines, servers, files, databases, and enterprise systems.
- Resolve identity across messy records and duplicate identifiers.
- Classify personal-data fields and data sensitivity.
- Apply DPDP retention, erasure, legal-hold, and exception rules.
- Recommend erase, retain, defer, or hold actions with explainable reasoning.
- Keep a human approval step before destructive actions.
- Show deletion execution status, evidence, downstream notifications, and audit trails.
- Give leadership a compliance dashboard with risk, SLA, and operational visibility.

## Frontend Tech Stack

- Vite for fast local development and production builds.
- React with TypeScript for typed, component-based UI.
- Tailwind CSS for utility-first styling and consistent design tokens.
- React Router for versioned, maintainable frontend routes.
- TanStack Query for API data fetching, caching, loading, retries, and background refresh.
- Zustand or React Context for lightweight UI/session state.
- Axios or a small Fetch wrapper for the API client.
- Lucide React for icons.
- Recharts for dashboard charts.
- Framer Motion for polished page transitions and custom loading animations.
- ESLint and Prettier for code quality.

## Environment Configuration

All configurable API values will come from environment variables. No API base URL, API version, timeout, feature flag, or external integration URL should be hardcoded inside components.

Planned `.env` values:

```env
VITE_APP_NAME="DPDP Erasure Assistant"
VITE_API_BASE_URL="http://localhost:8000"
VITE_API_VERSION="v1"
VITE_API_TIMEOUT_MS="30000"
VITE_ENABLE_MOCK_API="true"
VITE_ENABLE_DEMO_MODE="true"
VITE_ENABLE_AUDIT_EXPORT="true"
```

The frontend API root will be composed dynamically:

```ts
const apiRoot = `${VITE_API_BASE_URL}/api/${VITE_API_VERSION}`;
```

Example resolved API URL:

```text
http://localhost:8000/api/v1/erasure-requests
```

## Planned Routes

The first page of the app will be the dashboard, not a landing page.

| Route | Purpose |
| --- | --- |
| `/` | Main command dashboard with AI discovery, risk, SLA, erasure, and compliance overview |
| `/requests` | Erasure request queue with filters, status, priority, and SLA indicators |
| `/requests/:requestId` | Request detail view with identity, discovered data, decisions, approvals, execution, evidence, and audit timeline |
| `/discovery` | Agentic discovery console showing systems scanned, entities found, confidence, and unresolved matches |
| `/data-map` | Personal-data inventory across systems, files, databases, and departments |
| `/policy-rules` | DPDP retention and erasure rules, exceptions, legal holds, and explainability view |
| `/approvals` | Human approval workbench for recommended erase, retain, defer, and hold actions |
| `/audit` | Immutable audit trail, evidence packets, exports, and compliance history |
| `/reports` | Executive compliance reporting with SLA, risk, deletion outcomes, and unresolved exceptions |
| `/settings` | API settings, connectors, mock mode, organization profile, users, and notification preferences |

## Planned Frontend Structure

```text
src/
  app/
    App.tsx
    router.tsx
    providers.tsx
  assets/
    images/
    logos/
  components/
    common/
      AppShell.tsx
      PageHeader.tsx
      EmptyState.tsx
      ErrorState.tsx
      StatusBadge.tsx
      RiskBadge.tsx
      MetricCard.tsx
      Timeline.tsx
    layout/
      Sidebar.tsx
      Topbar.tsx
      MobileNav.tsx
    loading/
      AICoreLoader.tsx
      SkeletonBlock.tsx
      SkeletonTable.tsx
    charts/
      RiskTrendChart.tsx
      RequestVolumeChart.tsx
      ErasureOutcomeChart.tsx
    tables/
      DataTable.tsx
      RequestTable.tsx
      EvidenceTable.tsx
    forms/
      SearchInput.tsx
      FilterBar.tsx
      DateRangePicker.tsx
      ConfirmActionDialog.tsx
  config/
    env.ts
    routes.ts
    navigation.ts
  features/
    dashboard/
      DashboardPage.tsx
      components/
    requests/
      RequestsPage.tsx
      RequestDetailPage.tsx
      components/
    discovery/
      DiscoveryPage.tsx
      components/
    data-map/
      DataMapPage.tsx
      components/
    policy-rules/
      PolicyRulesPage.tsx
      components/
    approvals/
      ApprovalsPage.tsx
      components/
    audit/
      AuditPage.tsx
      components/
    reports/
      ReportsPage.tsx
      components/
    settings/
      SettingsPage.tsx
      components/
  lib/
    api/
      client.ts
      endpoints.ts
      mockAdapter.ts
    formatters/
      date.ts
      number.ts
      status.ts
    utils/
      cn.ts
      errors.ts
  mocks/
    dashboard.mock.ts
    requests.mock.ts
    discovery.mock.ts
    audit.mock.ts
    policy.mock.ts
  styles/
    globals.css
    theme.css
  types/
    api.ts
    request.ts
    discovery.ts
    policy.ts
    audit.ts
```

## Page Experience Plan

### Dashboard

The dashboard will be the visual centerpiece. It should feel like an AI security command center: polished, calm, high-trust, and data-rich.

Planned sections:

- Compliance posture score.
- Open erasure requests by status and priority.
- High-risk data locations discovered by agents.
- SLA breach warnings.
- AI recommendations needing approval.
- Deletion execution status.
- Recent evidence and audit activity.
- System connector health.
- Animated agent-discovery activity panel.

### Requests

The requests page will show a searchable and filterable operational queue.

Key columns:

- Request ID.
- Data principal.
- Request type.
- Identity verification status.
- Risk level.
- SLA due date.
- Recommended action.
- Approval status.
- Execution status.

### Request Detail

This will be the most important workflow page.

Planned sections:

- Request summary and data principal identity.
- Verification status.
- Discovered personal-data locations.
- AI reasoning and confidence.
- DPDP retention-rule decision matrix.
- Human approval actions.
- Deletion execution checklist.
- Evidence packet.
- Downstream notification status.
- Full audit timeline.

### Discovery

The discovery page will show how agentic AI scans systems.

Planned sections:

- Scan targets and connector status.
- Discovered entities.
- Identity-resolution graph.
- Personal-data classification.
- Confidence and ambiguity indicators.
- Exceptions that need review.

### Data Map

The data map will show where personal data exists across the organization.

Planned views:

- System-level inventory.
- Department-level data ownership.
- Data category heatmap.
- Retention requirement summary.
- Risk and exposure indicators.

### Policy Rules

This page will make the retention and erasure logic explainable.

Planned sections:

- Rule library.
- DPDP retention categories.
- Legal basis and exception mapping.
- Legal hold and deferred deletion rules.
- Rule simulation panel.

### Approvals

This page will support human-in-the-loop control.

Planned actions:

- Approve erasure.
- Reject recommendation.
- Request more discovery.
- Mark retention required.
- Place legal hold.
- Defer with reason.

### Audit

This page will focus on evidence and compliance defensibility.

Planned sections:

- Immutable audit timeline.
- Actor/action details.
- Before/after deletion evidence.
- Policy rule references.
- Exportable compliance packet.

### Reports

This page will support executive and compliance reporting.

Planned sections:

- SLA performance.
- Erasure completion rate.
- Retention exceptions.
- Risk trend.
- Department/system breakdown.
- Export controls.

### Settings

This page will keep configuration out of code.

Planned sections:

- API connection status.
- Mock API toggle.
- Organization profile.
- Connector configuration placeholders.
- Notification preferences.
- Role and access placeholders.

## Data and Mock API Layer

The frontend will be built so it can run against either mock data or a real backend.

Planned approach:

- Central API client in `src/lib/api/client.ts`.
- Versioned endpoint definitions in `src/lib/api/endpoints.ts`.
- Mock adapter in `src/lib/api/mockAdapter.ts`.
- Mock data under `src/mocks/`.
- `VITE_ENABLE_MOCK_API=true` will route requests to local mock data.
- `VITE_ENABLE_MOCK_API=false` will call the configured backend.
- All request/response contracts will be typed in `src/types/`.

Initial planned API groups:

```text
GET    /api/v1/dashboard/summary
GET    /api/v1/erasure-requests
GET    /api/v1/erasure-requests/:requestId
POST   /api/v1/erasure-requests/:requestId/approve
POST   /api/v1/erasure-requests/:requestId/defer
POST   /api/v1/erasure-requests/:requestId/hold
GET    /api/v1/discovery/scans
POST   /api/v1/discovery/scans
GET    /api/v1/data-map
GET    /api/v1/policy-rules
GET    /api/v1/audit-events
GET    /api/v1/reports/compliance
```

## Design System

The visual direction should communicate AI, cybersecurity, privacy, and reliability without becoming flashy or distracting.

### Theme

Planned color direction:

- Deep graphite and near-black backgrounds for focus.
- Electric cyan for AI signals and active scans.
- Emerald for compliant/success states.
- Amber for review/defer states.
- Red for high-risk or breach states.
- Soft slate surfaces for cards, tables, and panels.
- White and cool-gray text for readability.

### UI Style

- Professional security operations dashboard.
- Dense but readable layouts.
- Clear hierarchy for compliance status, risk, and required actions.
- Subtle glows only for AI scan states and focus highlights.
- Consistent spacing, radius, shadows, and borders.
- Accessible contrast.
- Responsive layouts for desktop and tablet-first usage, with mobile support.

### Components

Reusable components will be created for:

- Status badges.
- Risk badges.
- Metric cards.
- Data tables.
- Timeline events.
- Evidence rows.
- Policy decision cards.
- Approval dialogs.
- Connector health indicators.
- Empty, error, and loading states.

## Loading and Animation Approach

The app will include a custom AI-themed loading animation.

Planned loader:

- `AICoreLoader` with a central pulsing node.
- Orbiting data particles.
- Subtle scan rings.
- Short loading label such as `Initializing secure AI workspace`.

Additional loading states:

- Skeleton metric cards.
- Skeleton tables.
- Skeleton timelines.
- Optimistic button states for approval actions.
- Route-level loading fallback.
- Error states with retry actions.

Animations should be restrained and professional:

- Smooth page transitions.
- Small hover movement on actionable cards.
- Subtle table row highlights.
- Animated scan progress.
- No excessive decorative motion.

## State and Data-Flow Conventions

- Server state will be managed by TanStack Query.
- UI state such as sidebar collapse, filters, selected rows, and dialogs will be managed locally or with Zustand where shared.
- Components should receive typed props.
- Pages should orchestrate data fetching and pass data into presentational components.
- API calls should not be made directly inside deeply nested visual components.
- Filters and pagination should be URL-aware where useful.
- All destructive actions must go through confirmation dialogs.

## Frontend Best Practices

- Strict TypeScript types for API models and component props.
- No hardcoded API hosts or versions.
- Feature-first folder organization.
- Shared components only when reuse is real.
- Accessible labels for controls and icons.
- Responsive layouts with stable dimensions.
- Loading, empty, and error states on every data-heavy page.
- Clear status semantics for pending, approved, retained, erased, deferred, failed, and legal hold.
- Mock data shaped like realistic backend responses.
- Clean separation between configuration, API, components, feature pages, and types.
- No unrelated files or backend implementation in the frontend phase.

## Planned Implementation Order

1. Initialize Vite React TypeScript project.
2. Add Tailwind CSS and base theme tokens.
3. Add routing and app shell.
4. Add dynamic env config and versioned API client.
5. Add mock API data layer.
6. Build dashboard first.
7. Build request queue and request detail workflow.
8. Build discovery, data map, policy rules, approvals, audit, reports, and settings.
9. Add skeleton states and custom AI loader.
10. Add responsive QA and polish.
11. Run build/lint checks.

## Files Planned For Creation Later

```text
package.json
index.html
vite.config.ts
tsconfig.json
tsconfig.node.json
tailwind.config.ts
postcss.config.js
.env.example
.gitignore
src/main.tsx
src/app/App.tsx
src/app/router.tsx
src/app/providers.tsx
src/styles/globals.css
src/styles/theme.css
src/config/env.ts
src/config/routes.ts
src/config/navigation.ts
src/lib/api/client.ts
src/lib/api/endpoints.ts
src/lib/api/mockAdapter.ts
src/lib/utils/cn.ts
src/types/*.ts
src/mocks/*.ts
src/components/**/*
src/features/**/*
```

## Current Scope

Only this `README.md` is created in the initial step. No frontend source files, package files, environment files, or configuration files should be created until this README is reviewed and approved.
