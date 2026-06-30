import type { Bucket } from "@/types";

export const mockBuckets: Bucket[] = [
  {
    id: "system-admin",
    name: "System Admin",
    description: "Servers, patching, storage, databases, identity, and core infrastructure duties.",
    alertCount: 5,
    openTasks: 12,
    sopCount: 3,
    status: "degraded",
  },
  {
    id: "networking",
    name: "Networking",
    description: "Routing, switching, firewalls, VPNs, DNS, and network monitoring.",
    alertCount: 3,
    openTasks: 6,
    sopCount: 3,
    status: "degraded",
  },
  {
    id: "help-desk",
    name: "Help Desk",
    description: "End-user support, device provisioning, access requests, and ticket triage.",
    alertCount: 1,
    openTasks: 22,
    sopCount: 1,
    status: "healthy",
  },
];
