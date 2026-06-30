import type { ActivityEvent } from "@/types";
import { timeAgo } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import {
  AlertTriangle,
  CheckCircle2,
  FileText,
  Ticket,
  RefreshCw,
} from "lucide-react";

interface ActivityTimelineProps {
  events: ActivityEvent[];
}

const eventConfig: Record<
  string,
  { icon: React.ComponentType<{ className?: string }>; iconClass: string; bgClass: string }
> = {
  alert_created:   { icon: AlertTriangle, iconClass: "text-red-500",     bgClass: "bg-red-50"     },
  alert_resolved:  { icon: CheckCircle2,  iconClass: "text-emerald-600", bgClass: "bg-emerald-50" },
  sop_updated:     { icon: FileText,      iconClass: "text-blue-500",    bgClass: "bg-blue-50"    },
  ticket_opened:   { icon: Ticket,        iconClass: "text-amber-500",   bgClass: "bg-amber-50"   },
  project_updated: { icon: RefreshCw,     iconClass: "text-indigo-500",  bgClass: "bg-indigo-50"  },
};

const bucketColors: Record<string, string> = {
  "System Admin": "text-violet-600 bg-violet-50 border-violet-200",
  "Networking":   "text-indigo-600 bg-indigo-50 border-indigo-200",
  "Help Desk":    "text-blue-600 bg-blue-50 border-blue-200",
};

function getDateLabel(isoString: string): string {
  const date = new Date(isoString);
  const today = new Date("2026-06-14");
  const yesterday = new Date("2026-06-13");
  const d = new Date(date.toDateString());
  if (d.toDateString() === today.toDateString()) return "Today";
  if (d.toDateString() === yesterday.toDateString()) return "Yesterday";
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function ActivityTimeline({ events }: ActivityTimelineProps) {
  const grouped = events.reduce<Record<string, ActivityEvent[]>>((acc, event) => {
    const label = getDateLabel(event.timestamp);
    if (!acc[label]) acc[label] = [];
    acc[label].push(event);
    return acc;
  }, {});

  const dayOrder = ["Today", "Yesterday"];
  const sortedGroups = [
    ...dayOrder.filter((d) => grouped[d]),
    ...Object.keys(grouped).filter((d) => !dayOrder.includes(d)),
  ];

  return (
    <div className="space-y-6">
      {sortedGroups.map((day) => (
        <div key={day}>
          <div className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-gray-400">
            {day}
          </div>
          <div className="rounded-xl bg-white shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-50">
            {grouped[day].map((event) => {
              const config = eventConfig[event.type];
              const Icon = config.icon;
              return (
                <div
                  key={event.id}
                  className="flex items-start gap-4 px-5 py-4 hover:bg-gray-50 transition-colors"
                >
                  <div
                    className={cn(
                      "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                      config.bgClass
                    )}
                  >
                    <Icon className={cn("h-4 w-4", config.iconClass)} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-700 leading-snug">{event.description}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="text-[11px] text-gray-400">{timeAgo(event.timestamp)}</span>
                      <span className="text-[11px] text-gray-300">·</span>
                      <span className="text-[11px] text-gray-500">{event.user}</span>
                      <span
                        className={cn(
                          "inline-flex items-center rounded-md border px-1.5 py-0 text-[10px] font-medium",
                          bucketColors[event.bucket]
                        )}
                      >
                        {event.bucket}
                      </span>
                    </div>
                  </div>
                  <span className="shrink-0 text-[11px] text-gray-400 tabular-nums">
                    {new Date(event.timestamp).toLocaleTimeString("en-US", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
