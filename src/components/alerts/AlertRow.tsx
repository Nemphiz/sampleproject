import { TableRow, TableCell } from "@/components/ui/table";
import type { Alert } from "@/types";
import { timeAgo, statusLabel, severityLabel } from "@/lib/formatters";
import { cn } from "@/lib/utils";

const severityConfig: Record<string, { dot: string; text: string }> = {
  critical: { dot: "bg-red-500",    text: "text-red-600"    },
  warning:  { dot: "bg-amber-400",  text: "text-amber-600"  },
  info:     { dot: "bg-blue-400",   text: "text-blue-600"   },
};

const statusConfig: Record<string, string> = {
  open:         "text-red-600 bg-red-50 border-red-200",
  acknowledged: "text-amber-600 bg-amber-50 border-amber-200",
  resolved:     "text-emerald-600 bg-emerald-50 border-emerald-200",
};

const sourceBadge: Record<string, string> = {
  Zabbix: "text-violet-600 bg-violet-50 border-violet-200",
  Nagios: "text-orange-600 bg-orange-50 border-orange-200",
  Manual: "text-gray-500 bg-gray-100 border-gray-200",
};

const bucketColors: Record<string, string> = {
  "System Admin": "text-violet-600",
  "Networking":   "text-indigo-600",
  "Help Desk":    "text-blue-600",
};

export default function AlertRow({ alert }: { alert: Alert }) {
  const sev = severityConfig[alert.severity];
  return (
    <TableRow className="border-gray-100 hover:bg-gray-50">
      <TableCell>
        <div className={cn("flex items-center gap-2", sev.text)}>
          <div className={cn("h-2 w-2 shrink-0 rounded-full", sev.dot)} />
          <span className="text-xs font-medium">{severityLabel(alert.severity)}</span>
        </div>
      </TableCell>
      <TableCell className="max-w-xs">
        <div>
          <p className="text-xs font-medium text-gray-800 truncate">{alert.title}</p>
          {alert.linkedProject && (
            <p className="text-[10px] text-gray-400 truncate mt-0.5">{alert.linkedProject}</p>
          )}
        </div>
      </TableCell>
      <TableCell>
        <span className="font-mono text-[11px] text-gray-500">{alert.host}</span>
      </TableCell>
      <TableCell>
        <span
          className={cn(
            "inline-flex items-center rounded-md border px-1.5 py-0.5 text-[10px] font-medium",
            sourceBadge[alert.source]
          )}
        >
          {alert.source}
        </span>
      </TableCell>
      <TableCell>
        <span className={cn("text-xs font-medium", bucketColors[alert.bucket])}>{alert.bucket}</span>
      </TableCell>
      <TableCell>
        <span
          className={cn(
            "inline-flex items-center rounded-md border px-1.5 py-0.5 text-[10px] font-medium",
            statusConfig[alert.status]
          )}
        >
          {statusLabel(alert.status)}
        </span>
      </TableCell>
      <TableCell>
        <span className="text-[11px] text-gray-400">{timeAgo(alert.firstSeen)}</span>
      </TableCell>
      <TableCell>
        <span className="text-[11px] text-gray-600">{alert.assignedTo}</span>
      </TableCell>
    </TableRow>
  );
}
