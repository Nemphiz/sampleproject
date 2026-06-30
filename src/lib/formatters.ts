const NOW = new Date("2026-06-14T10:05:00Z");

export function timeAgo(isoString: string): string {
  const date = new Date(isoString);
  const diffMs = NOW.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);

  if (diffMin < 1) return "just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHr < 24) return `${diffHr}h ago`;
  if (diffDay === 1) return "Yesterday";
  return `${diffDay}d ago`;
}

export function formatDate(isoString: string): string {
  return new Date(isoString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function severityLabel(severity: string): string {
  const map: Record<string, string> = {
    critical: "Critical",
    warning: "Warning",
    info: "Info",
  };
  return map[severity] ?? severity;
}

export function statusLabel(status: string): string {
  const map: Record<string, string> = {
    "on-track": "On Track",
    "at-risk": "At Risk",
    "blocked": "Blocked",
    "current": "Current",
    "needs-review": "Needs Review",
    "outdated": "Outdated",
    "healthy": "Healthy",
    "degraded": "Degraded",
    "open": "Open",
    "acknowledged": "Acknowledged",
    "resolved": "Resolved",
  };
  return map[status] ?? status;
}
