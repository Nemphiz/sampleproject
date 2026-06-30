import type { Sop } from "@/types";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/formatters";
import { User, Calendar } from "lucide-react";

const statusConfig: Record<string, { label: string; cls: string }> = {
  current:        { label: "Current",      cls: "text-emerald-600 bg-emerald-50 border-emerald-200" },
  "needs-review": { label: "Needs Review", cls: "text-amber-600 bg-amber-50 border-amber-200"       },
  outdated:       { label: "Outdated",     cls: "text-red-600 bg-red-50 border-red-200"             },
};

const bucketColors: Record<string, string> = {
  "System Admin": "text-violet-600 bg-violet-50 border-violet-200",
  "Networking":   "text-indigo-600 bg-indigo-50 border-indigo-200",
  "Help Desk":    "text-blue-600 bg-blue-50 border-blue-200",
};

export default function SopCard({ sop }: { sop: Sop }) {
  const status = statusConfig[sop.status];
  const bucket = bucketColors[sop.bucket];
  return (
    <div className="flex flex-col gap-3 rounded-xl bg-white shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-semibold text-gray-800 leading-snug">{sop.title}</h3>
        <span
          className={cn(
            "shrink-0 inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold",
            status.cls
          )}
        >
          {status.label}
        </span>
      </div>

      <span
        className={cn(
          "self-start inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-medium",
          bucket
        )}
      >
        {sop.bucket}
      </span>

      <div className="flex items-center gap-4 border-t border-gray-100 pt-3 mt-auto">
        <div className="flex items-center gap-1.5 text-[11px] text-gray-400">
          <User className="h-3 w-3" />
          {sop.owner}
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-gray-400">
          <Calendar className="h-3 w-3" />
          {formatDate(sop.lastReviewed)}
        </div>
      </div>
    </div>
  );
}
