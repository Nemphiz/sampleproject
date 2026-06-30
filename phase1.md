# Phase 01 — UI Foundation & Product Shell

## Objective
Build the visual foundation for an IT/Sysadmin Command Center MVP. This phase is UI-only and should create a polished, executive-demo-ready shell that clearly communicates the product concept without requiring backend integrations.

## Scope
Create the base application layout, navigation, page structure, visual hierarchy, and placeholder data model for the command center.

## Out of Scope
- Real authentication
- Real Zabbix API integration
- Real ticketing integrations
- Persistent database storage
- Production-ready RBAC
- Terraform, deployment automation, or backend services

## Core UX Goal
The user should immediately understand that this is a centralized operations dashboard for sysadmin, networking, and help desk workstreams, with alerts, SOPs, projects, and operational status visible from one place.

## Primary Screens

### 1. Command Center Dashboard
Create a main dashboard with:
- Top-level system health summary
- Alert summary cards
- Active project/work bucket cards
- Recent activity feed
- SOP quick-access panel
- Team workload or queue overview

Recommended dashboard cards:
- Critical Alerts
- Warning Alerts
- Open Help Desk Items
- Active Network Tasks
- System Admin Tasks
- SOPs Needing Review
- Projects At Risk
- Recently Updated Runbooks

### 2. Left Navigation
Create a persistent left sidebar with:
- Dashboard
- Buckets
  - System Admin
  - Networking
  - Help Desk
- Alerts
- SOP Library
- Projects
- Activity
- Settings

### 3. Header Bar
Create a top header with:
- App name: `Ops Command Center`
- Global search input
- Environment selector mock: `Production`, `Staging`, `Lab`
- Notification icon
- User avatar placeholder

## Visual Direction
Use a modern SaaS/admin-console style:
- Dark mode preferred for NOC/Sysadmin feel
- High contrast status colors
- Clean cards
- Dense but readable layout
- Professional enough for leadership demo
- Avoid playful styling

## Suggested UI Components
- Sidebar navigation
- Header/search bar
- Dashboard summary cards
- Status badges
- Alert severity pills
- Data tables
- Activity timeline
- Empty states
- Filter chips
- Modal shell for future detail views

## Mock Data Requirements
Create static/mock data for:
- 8–12 alerts
- 3 buckets: System Admin, Networking, Help Desk
- 5–8 SOPs
- 4–6 projects
- Recent activity events

## Example Alert Data Shape
```ts
{
  id: "alert-001",
  source: "Zabbix",
  severity: "critical",
  title: "Database replica lag above threshold",
  host: "mysql-replica-02",
  bucket: "System Admin",
  linkedProject: "Database Reliability",
  status: "open",
  firstSeen: "2026-06-14T09:42:00Z",
  assignedTo: "Unassigned"
}
```

## Example Bucket Data Shape
```ts
{
  id: "system-admin",
  name: "System Admin",
  description: "Servers, patching, storage, databases, identity, and core infrastructure duties.",
  alertCount: 5,
  openTasks: 12,
  sopCount: 8,
  status: "degraded"
}
```

## Verification Criteria
This phase is complete when:
- The app has a polished shell with sidebar and header
- Dashboard loads with mock operational data
- Bucket summaries are visible
- Alerts appear connected to buckets/projects at a UI level
- SOPs are visible as first-class operational objects
- No backend is required to run the demo

## Claude Build Prompt
Build the UI foundation for an IT/Sysadmin Command Center MVP. Focus only on frontend UI and mock data. Create a modern dark-mode admin dashboard with sidebar navigation, top header, summary cards, mock Zabbix-style alert cards, bucket summaries for System Admin, Networking, and Help Desk, an SOP quick-access section, project summary cards, and recent activity. Do not build backend services or real integrations yet. Keep the code simple, clean, and easy to extend.
