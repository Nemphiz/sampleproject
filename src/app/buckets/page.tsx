import BucketCard from "@/components/buckets/BucketCard";
import { mockBuckets } from "@/data/buckets";

export default function BucketsPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-lg font-semibold text-gray-900">Buckets</h1>
        <p className="text-sm text-gray-400 mt-0.5">
          Operational workstream status and workloads
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {mockBuckets.map((bucket) => (
          <BucketCard key={bucket.id} bucket={bucket} />
        ))}
      </div>
    </div>
  );
}
