import type { Project } from "@/types";

export const mockProjects: Project[] = [
  {
    id: "proj-001",
    name: "Database Reliability Initiative",
    bucket: "System Admin",
    status: "at-risk",
    progress: 45,
    owner: "J. Reyes",
    dueDate: "2026-07-15",
  },
  {
    id: "proj-002",
    name: "Q2 Patch Compliance",
    bucket: "System Admin",
    status: "on-track",
    progress: 72,
    owner: "J. Reyes",
    dueDate: "2026-06-30",
  },
  {
    id: "proj-003",
    name: "Core Network Hardening",
    bucket: "Networking",
    status: "blocked",
    progress: 30,
    owner: "T. Okoro",
    dueDate: "2026-08-01",
  },
  {
    id: "proj-004",
    name: "Security Hardening Q2",
    bucket: "Networking",
    status: "on-track",
    progress: 60,
    owner: "A. Singh",
    dueDate: "2026-06-30",
  },
  {
    id: "proj-005",
    name: "HD Triage Automation",
    bucket: "Help Desk",
    status: "at-risk",
    progress: 20,
    owner: "M. Carver",
    dueDate: "2026-09-01",
  },
];
