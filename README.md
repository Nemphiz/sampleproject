# IT/Sysadmin Command Center — Phase 1

A dark-themed, light-mode admin dashboard MVP for IT operations teams. Built as a UI-only shell with static mock data — no backend required.

## Stack

- **Next.js 16** (App Router, `src/` directory)
- **TypeScript**
- **Tailwind CSS v4** — no config file; theme via `@theme inline` in `globals.css`
- **shadcn/ui v4** — "base-nova" style, OKLCH colors, `@base-ui/react` primitives
- **Lucide React** — icons

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

| Route | Description |
|---|---|
| `/` | Dashboard — 8 summary cards + 3-panel preview (alerts, activity, SOPs) |
| `/alerts` | Full alerts table with severity/status filter chips |
| `/buckets` | Workstream health cards (System Admin, Networking, Help Desk) |
| `/sop-library` | SOP cards with status badges and owner metadata |
| `/projects` | Project cards with progress bars and status filter |
| `/activity` | Grouped timeline of operational events |
| `/settings` | Placeholder — coming in a future phase |

## Project structure

```
src/
├── app/               # Next.js App Router pages
├── components/
│   ├── layout/        # AppShell, Sidebar, Header
│   ├── dashboard/     # SummaryCard, preview panels
│   ├── alerts/        # AlertTable, AlertRow, SeverityFilter
│   ├── buckets/       # BucketCard
│   ├── sop/           # SopCard
│   ├── projects/      # ProjectCard
│   ├── activity/      # ActivityTimeline
│   └── ui/            # shadcn-generated components
├── data/              # Static mock data (alerts, buckets, sops, projects, activity)
├── types/             # TypeScript interfaces and union types
└── lib/               # cn() utility, formatters (timeAgo, formatDate)
```

## Mock data

All data is static and lives in `src/data/`. The `formatters.ts` module uses a fixed reference time of `2026-06-14T10:05:00Z` so relative timestamps ("2h ago", "yesterday") remain realistic regardless of when the app runs.

## Build

```bash
npm run build
```

Zero TypeScript errors expected. All 10 routes compile as static or client components.
