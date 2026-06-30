import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Sop } from "@/types";
import { cn } from "@/lib/utils";

interface SopQuickAccessProps {
  sops: Sop[];
  limit?: number;
}

const statusConfig: Record<string, { label: string; cls: string }> = {
  current:        { label: "Current",      cls: "text-emerald-600 bg-emerald-50 border-emerald-200" },
  "needs-review": { label: "Review",       cls: "text-amber-600 bg-amber-50 border-amber-200"       },
  outdated:       { label: "Outdated",     cls: "text-red-600 bg-red-50 border-red-200"             },
};

export default function SopQuickAccess({ sops, limit = 5 }: SopQuickAccessProps) {
  const displayed = sops.slice(0, limit);

  return (
    <div className="flex flex-col rounded-xl bg-white shadow-sm border border-gray-100 overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100">
        <h3 className="text-sm font-semibold text-gray-800">SOP Library</h3>
        <Link
          href="/sop-library"
          className="flex items-center gap-1 text-xs text-gray-400 hover:text-indigo-600 transition-colors"
        >
          View all
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
      <div className="divide-y divide-gray-50">
        {displayed.map((sop) => {
          const status = statusConfig[sop.status];
          return (
            <div
              key={sop.id}
              className="flex items-center justify-between gap-2 px-5 py-3 hover:bg-gray-50 transition-colors"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-gray-700 truncate">{sop.title}</p>
                <p className="text-[10px] text-gray-400 mt-0.5">{sop.owner}</p>
              </div>
              <span
                className={cn(
                  "shrink-0 inline-flex items-center rounded-md border px-1.5 py-0.5 text-[10px] font-medium",
                  status.cls
                )}
              >
                {status.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
