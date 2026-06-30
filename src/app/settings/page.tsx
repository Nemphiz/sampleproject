import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-lg font-semibold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-400 mt-0.5">
          Application configuration and preferences
        </p>
      </div>

      <div className="flex flex-col items-center justify-center rounded-xl bg-white shadow-sm border border-gray-100 py-20 gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100">
          <Settings className="h-6 w-6 text-gray-400" />
        </div>
        <p className="text-sm font-medium text-gray-500">Settings coming soon</p>
        <p className="text-xs text-gray-500 max-w-xs text-center">
          User preferences, integrations, and RBAC configuration will be available in a future release.
        </p>
      </div>
    </div>
  );
}
