import Link from "next/link";
import { ArrowRight, AlertTriangle, CheckCircle2, FileText, Ticket, RefreshCw } from "lucide-react";
import type { ActivityEvent } from "@/types";
import { timeAgo } from "@/lib/formatters";
import { cn } from "@/lib/utils";

interface ActivityFeedProps {
  events: ActivityEvent[];
  limit?: number;
}

const eventConfig: Record<
  string,
  { icon: React.ComponentType<{ className?: string }>; iconClass: string; bgClass: string }
> = {
  alert_created:   { icon: AlertTriangle,  iconClass: "text-red-500",     bgClass: "bg-red-50"     },
  alert_resolved:  { icon: CheckCircle2,   iconClass: "text-emerald-600", bgClass: "bg-emerald-50" },
  sop_updated:     { icon: FileText,       iconClass: "text-blue-500",    bgClass: "bg-blue-50"    },
  ticket_opened:   { icon: Ticket,         iconClass: "text-amber-500",   bgClass: "bg-amber-50"   },
  project_updated: { icon: RefreshCw,      iconClass: "text-indigo-500",  bgClass: "bg-indigo-50"  },
};

const bucketColors: Record<string, string> = {
  "System Admin": "text-violet-600 bg-violet-50 border-violet-200",
  "Networking":   "text-indigo-600 bg-indigo-50 border-indigo-200",
  "Help Desk":    "text-blue-600 bg-blue-50 border-blue-200",
};

export default function ActivityFeed({ events, limit = 5 }: ActivityFeedProps) {
  const displayed = events.slice(0, limit);

  return (
    <div className="flex flex-col rounded-xl bg-white shadow-sm border border-gray-100 overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100">
        <h3 className="text-sm font-semibold text-gray-800">Activity</h3>
        <Link
          href="/activity"
          className="flex items-center gap-1 text-xs text-gray-400 hover:text-indigo-600 transition-colors"
        >
          View all
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
      <div className="divide-y divide-gray-50">
        {displayed.map((event) => {
          const config = eventConfig[event.type];
          const Icon = config.icon;
          return (
            <div
              key={event.id}
              className="flex items-start gap-3 px-5 py-3 hover:bg-gray-50 transition-colors"
            >
              <div className={cn("mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg", config.bgClass)}>
                <Icon className={cn("h-3 w-3", config.iconClass)} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[11px] text-gray-700 leading-snug">{event.description}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] text-gray-400">{timeAgo(event.timestamp)}</span>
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
            </div>
          );
        })}
      </div>
    </div>
  );
}
