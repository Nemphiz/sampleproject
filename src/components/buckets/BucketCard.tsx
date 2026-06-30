import type { Bucket } from "@/types";
import { cn } from "@/lib/utils";
import { AlertTriangle, ListTodo, BookOpen } from "lucide-react";

const statusConfig: Record<string, { label: string; cls: string; dot: string }> = {
  healthy:  { label: "Healthy",  cls: "text-emerald-600 bg-emerald-50 border-emerald-200", dot: "bg-emerald-500" },
  degraded: { label: "Degraded", cls: "text-amber-600 bg-amber-50 border-amber-200",       dot: "bg-amber-400"  },
  critical: { label: "Critical", cls: "text-red-600 bg-red-50 border-red-200",             dot: "bg-red-500"    },
};

const borderAccent: Record<string, string> = {
  healthy:  "border-t-emerald-500",
  degraded: "border-t-amber-400",
  critical: "border-t-red-500",
};

export default function BucketCard({ bucket }: { bucket: Bucket }) {
  const status = statusConfig[bucket.status];
  return (
    <div
      className={cn(
        "flex flex-col rounded-xl bg-white shadow-sm border border-gray-100 border-t-2 overflow-hidden",
        borderAccent[bucket.status]
      )}
    >
      <div className="flex items-start justify-between px-5 py-4 border-b border-gray-100">
        <div>
          <h3 className="text-sm font-semibold text-gray-900">{bucket.name}</h3>
          <p className="text-xs text-gray-500 mt-1 leading-relaxed">{bucket.description}</p>
        </div>
        <span
          className={cn(
            "ml-4 shrink-0 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
            status.cls
          )}
        >
          <span className={cn("h-1.5 w-1.5 rounded-full", status.dot)} />
          {status.label}
        </span>
      </div>

      <div className="grid grid-cols-3 divide-x divide-gray-100">
        <Stat icon={AlertTriangle} label="Alerts"     value={bucket.alertCount} colorClass="text-red-500"     />
        <Stat icon={ListTodo}     label="Open Tasks"  value={bucket.openTasks}  colorClass="text-indigo-500"  />
        <Stat icon={BookOpen}     label="SOPs"        value={bucket.sopCount}   colorClass="text-gray-400"    />
      </div>
    </div>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
  colorClass,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: number;
  colorClass: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1.5 py-5">
      <Icon className={cn("h-4 w-4", colorClass)} />
      <span className="text-2xl font-bold tabular-nums text-gray-900">{value}</span>
      <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">{label}</span>
    </div>
  );
}
