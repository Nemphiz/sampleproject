import SummaryCardGrid from "@/components/dashboard/SummaryCardGrid";
import AlertsPreview from "@/components/dashboard/AlertsPreview";
import ActivityFeed from "@/components/dashboard/ActivityFeed";
import SopQuickAccess from "@/components/dashboard/SopQuickAccess";
import { mockAlerts } from "@/data/alerts";
import { mockActivity } from "@/data/activity";
import { mockSops } from "@/data/sops";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-400 mt-0.5">
          Jun 14, 2026 — Operations overview
        </p>
      </div>

      <SummaryCardGrid />

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
        <div className="xl:col-span-2">
          <AlertsPreview alerts={mockAlerts} limit={4} />
        </div>
        <div className="xl:col-span-2">
          <ActivityFeed events={mockActivity} limit={5} />
        </div>
        <div className="xl:col-span-1">
          <SopQuickAccess sops={mockSops} limit={5} />
        </div>
      </div>
    </div>
  );
}
