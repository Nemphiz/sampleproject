import {
  AlertTriangle,
  AlertCircle,
  Ticket,
  Network,
  Server,
  BookOpen,
  FolderKanban,
  BookMarked,
} from "lucide-react";
import SummaryCard from "./SummaryCard";
import { mockAlerts } from "@/data/alerts";
import { mockBuckets } from "@/data/buckets";
import { mockSops } from "@/data/sops";
import { mockProjects } from "@/data/projects";

export default function SummaryCardGrid() {
  const criticalAlerts = mockAlerts.filter(
    (a) => a.severity === "critical" && a.status !== "resolved"
  ).length;
  const warningAlerts = mockAlerts.filter(
    (a) => a.severity === "warning" && a.status !== "resolved"
  ).length;

  const helpDeskBucket = mockBuckets.find((b) => b.id === "help-desk")!;
  const networkingBucket = mockBuckets.find((b) => b.id === "networking")!;
  const sysAdminBucket = mockBuckets.find((b) => b.id === "system-admin")!;

  const sopsNeedingReview = mockSops.filter((s) => s.status !== "current").length;
  const projectsAtRisk = mockProjects.filter(
    (p) => p.status === "at-risk" || p.status === "blocked"
  ).length;
  const recentRunbooks = mockSops.filter((s) => s.status === "current").length;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <SummaryCard
        title="Critical Alerts"
        value={criticalAlerts}
        subtitle="Requires immediate action"
        icon={AlertTriangle}
        accentColor="red"
        href="/alerts"
      />
      <SummaryCard
        title="Warning Alerts"
        value={warningAlerts}
        subtitle="Monitor and investigate"
        icon={AlertCircle}
        accentColor="amber"
        href="/alerts"
      />
      <SummaryCard
        title="Open HD Items"
        value={helpDeskBucket.openTasks}
        subtitle="Help Desk queue"
        icon={Ticket}
        accentColor="blue"
        href="/buckets"
      />
      <SummaryCard
        title="Network Tasks"
        value={networkingBucket.openTasks}
        subtitle="Active networking issues"
        icon={Network}
        accentColor="indigo"
        href="/buckets"
      />
      <SummaryCard
        title="SysAdmin Tasks"
        value={sysAdminBucket.openTasks}
        subtitle="Open infrastructure tasks"
        icon={Server}
        accentColor="slate"
        href="/buckets"
      />
      <SummaryCard
        title="SOPs Needing Review"
        value={sopsNeedingReview}
        subtitle="Outdated or needs review"
        icon={BookOpen}
        accentColor="amber"
        href="/sop-library"
      />
      <SummaryCard
        title="Projects At Risk"
        value={projectsAtRisk}
        subtitle="At-risk or blocked"
        icon={FolderKanban}
        accentColor="red"
        href="/projects"
      />
      <SummaryCard
        title="Recent Runbooks"
        value={recentRunbooks}
        subtitle="Updated & current SOPs"
        icon={BookMarked}
        accentColor="emerald"
        href="/sop-library"
      />
    </div>
  );
}
