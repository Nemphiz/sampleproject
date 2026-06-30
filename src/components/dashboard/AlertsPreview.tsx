import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Alert } from "@/types";
import { timeAgo } from "@/lib/formatters";
import { cn } from "@/lib/utils";

interface AlertsPreviewProps {
  alerts: Alert[];
  limit?: number;
}

const severityDot: Record<string, string> = {
  critical: "bg-red-500",
  warning:  "bg-amber-400",
  info:     "bg-blue-400",
};

const sourceBadge: Record<string, string> = {
  Zabbix: "text-violet-600 bg-violet-50 border-violet-200",
  Nagios: "text-orange-600 bg-orange-50 border-orange-200",
  Manual: "text-gray-500 bg-gray-100 border-gray-200",
};

export default function AlertsPreview({ alerts, limit = 4 }: AlertsPreviewProps) {
  const displayed = alerts.filter((a) => a.status !== "resolved").slice(0, limit);

  return (
    <div className="flex flex-col rounded-xl bg-white shadow-sm border border-gray-100 overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100">
        <h3 className="text-sm font-semibold text-gray-800">Recent Alerts</h3>
        <Link
          href="/alerts"
          className="flex items-center gap-1 text-xs text-gray-400 hover:text-indigo-600 transition-colors"
        >
          View all
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
      <div className="divide-y divide-gray-50">
        {displayed.map((alert) => (
          <div
            key={alert.id}
            className="flex items-start gap-3 px-5 py-3 hover:bg-gray-50 transition-colors"
          >
            <div className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", severityDot[alert.severity])} />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-gray-800 truncate">{alert.title}</p>
              <p className="text-[11px] text-gray-400 mt-0.5 font-mono">{alert.host}</p>
            </div>
            <div className="flex flex-col items-end gap-1 shrink-0">
              <span
                className={cn(
                  "inline-flex items-center rounded-md border px-1.5 py-0.5 text-[10px] font-medium",
                  sourceBadge[alert.source]
                )}
              >
                {alert.source}
              </span>
              <span className="text-[10px] text-gray-400">{timeAgo(alert.firstSeen)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
