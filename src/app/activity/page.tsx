import ActivityTimeline from "@/components/activity/ActivityTimeline";
import { mockActivity } from "@/data/activity";

export default function ActivityPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-lg font-semibold text-gray-900">Activity</h1>
        <p className="text-sm text-gray-400 mt-0.5">
          Recent operations events across all buckets
        </p>
      </div>
      <ActivityTimeline events={mockActivity} />
    </div>
  );
}
