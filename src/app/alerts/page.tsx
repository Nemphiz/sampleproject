"use client";

import { useState, useMemo } from "react";
import AlertTable from "@/components/alerts/AlertTable";
import SeverityFilter from "@/components/alerts/SeverityFilter";
import { mockAlerts } from "@/data/alerts";
import type { AlertSeverity, AlertStatus } from "@/types";

type SeverityFilter = AlertSeverity | "all";
type StatusFilter = AlertStatus | "all";

export default function AlertsPage() {
  const [severity, setSeverity] = useState<SeverityFilter>("all");
  const [status, setStatus] = useState<StatusFilter>("all");

  const filtered = useMemo(() => {
    return mockAlerts.filter((alert) => {
      if (severity !== "all" && alert.severity !== severity) return false;
      if (status !== "all" && alert.status !== status) return false;
      return true;
    });
  }, [severity, status]);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-lg font-semibold text-gray-900">Alerts</h1>
        <p className="text-sm text-gray-400 mt-0.5">
          {filtered.length} of {mockAlerts.length} alerts
        </p>
      </div>

      <SeverityFilter
        severity={severity}
        status={status}
        onSeverityChange={setSeverity}
        onStatusChange={setStatus}
      />

      <AlertTable alerts={filtered} />
    </div>
  );
}
