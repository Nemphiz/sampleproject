import type { Project } from "@/types";
import { cn } from "@/lib/utils";
import { statusLabel } from "@/lib/formatters";
import { User, Calendar } from "lucide-react";

const statusConfig: Record<string, { cls: string; bar: string }> = {
  "on-track": { cls: "text-emerald-600 bg-emerald-50 border-emerald-200", bar: "bg-emerald-500" },
  "at-risk":  { cls: "text-amber-600 bg-amber-50 border-amber-200",       bar: "bg-amber-400"  },
  blocked:    { cls: "text-red-600 bg-red-50 border-red-200",             bar: "bg-red-500"    },
};

const bucketColors: Record<string, string> = {
  "System Admin": "text-violet-600 bg-violet-50 border-violet-200",
  "Networking":   "text-indigo-600 bg-indigo-50 border-indigo-200",
  "Help Desk":    "text-blue-600 bg-blue-50 border-blue-200",
};

export default function ProjectCard({ project }: { project: Project }) {
  const status = statusConfig[project.status];
  const bucket = bucketColors[project.bucket];
  return (
    <div className="flex flex-col gap-4 rounded-xl bg-white shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-semibold text-gray-800 leading-snug">{project.name}</h3>
        <span
          className={cn(
            "shrink-0 inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold",
            status.cls
          )}
        >
          {statusLabel(project.status)}
        </span>
      </div>

      <span
        className={cn(
          "self-start inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-medium",
          bucket
        )}
      >
        {project.bucket}
      </span>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-gray-400 font-medium">Progress</span>
          <span className="text-gray-600 font-semibold tabular-nums">{project.progress}%</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-gray-100 overflow-hidden">
          <div
            className={cn("h-full rounded-full transition-all", status.bar)}
            style={{ width: `${project.progress}%` }}
          />
        </div>
      </div>

      <div className="flex items-center gap-4 border-t border-gray-100 pt-3">
        <div className="flex items-center gap-1.5 text-[11px] text-gray-400">
          <User className="h-3 w-3" />
          {project.owner}
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-gray-400">
          <Calendar className="h-3 w-3" />
          {project.dueDate}
        </div>
      </div>
    </div>
  );
}
