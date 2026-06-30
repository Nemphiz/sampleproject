"use client";

import { cn } from "@/lib/utils";
import type { AlertSeverity, AlertStatus } from "@/types";

type SeverityFilter = AlertSeverity | "all";
type StatusFilter = AlertStatus | "all";

interface SeverityFilterProps {
  severity: SeverityFilter;
  status: StatusFilter;
  onSeverityChange: (v: SeverityFilter) => void;
  onStatusChange: (v: StatusFilter) => void;
}

const severities: { value: SeverityFilter; label: string; activeCls: string }[] = [
  { value: "all",      label: "All",      activeCls: "bg-gray-800 text-white border-gray-800"          },
  { value: "critical", label: "Critical", activeCls: "bg-red-500 text-white border-red-500"             },
  { value: "warning",  label: "Warning",  activeCls: "bg-amber-500 text-white border-amber-500"         },
  { value: "info",     label: "Info",     activeCls: "bg-blue-500 text-white border-blue-500"           },
];

const statuses: { value: StatusFilter; label: string }[] = [
  { value: "all",          label: "All Statuses"  },
  { value: "open",         label: "Open"          },
  { value: "acknowledged", label: "Acknowledged"  },
  { value: "resolved",     label: "Resolved"      },
];

export default function SeverityFilter({
  severity,
  status,
  onSeverityChange,
  onStatusChange,
}: SeverityFilterProps) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="flex flex-wrap gap-1.5">
        {severities.map((s) => (
          <button
            key={s.value}
            onClick={() => onSeverityChange(s.value)}
            className={cn(
              "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
              severity === s.value
                ? s.activeCls
                : "border-gray-200 text-gray-500 bg-white hover:bg-gray-50"
            )}
          >
            {s.label}
          </button>
        ))}
      </div>
      <div className="w-px h-5 bg-gray-200" />
      <div className="flex flex-wrap gap-1.5">
        {statuses.map((s) => (
          <button
            key={s.value}
            onClick={() => onStatusChange(s.value)}
            className={cn(
              "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
              status === s.value
                ? "bg-gray-800 text-white border-gray-800"
                : "border-gray-200 text-gray-500 bg-white hover:bg-gray-50"
            )}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
