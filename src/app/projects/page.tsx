"use client";

import { useState, useMemo } from "react";
import ProjectCard from "@/components/projects/ProjectCard";
import { mockProjects } from "@/data/projects";
import { cn } from "@/lib/utils";
import type { ProjectStatus } from "@/types";

type Filter = ProjectStatus | "all";

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "on-track", label: "On Track" },
  { value: "at-risk", label: "At Risk" },
  { value: "blocked", label: "Blocked" },
];

export default function ProjectsPage() {
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = useMemo(() => {
    if (filter === "all") return mockProjects;
    return mockProjects.filter((p) => p.status === filter);
  }, [filter]);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-lg font-semibold text-gray-900">Projects</h1>
        <p className="text-sm text-gray-400 mt-0.5">
          {filtered.length} of {mockProjects.length} projects
        </p>
      </div>

      <div className="flex gap-1.5">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={cn(
              "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
              filter === f.value
                ? "bg-gray-800 text-white border-gray-800"
                : "border-gray-200 text-gray-500 bg-white hover:bg-gray-50"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
