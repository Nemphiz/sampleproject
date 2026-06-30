export type AlertSource = "Zabbix" | "Nagios" | "Manual";
export type AlertSeverity = "critical" | "warning" | "info";
export type AlertStatus = "open" | "acknowledged" | "resolved";
export type BucketName = "System Admin" | "Networking" | "Help Desk";
export type BucketStatus = "healthy" | "degraded" | "critical";
export type SopStatus = "current" | "needs-review" | "outdated";
export type ProjectStatus = "on-track" | "at-risk" | "blocked";
export type ActivityEventType =
  | "alert_created"
  | "alert_resolved"
  | "sop_updated"
  | "ticket_opened"
  | "project_updated";

export interface Alert {
  id: string;
  source: AlertSource;
  severity: AlertSeverity;
  title: string;
  host: string;
  bucket: BucketName;
  linkedProject?: string;
  status: AlertStatus;
  firstSeen: string;
  assignedTo: string;
}

export interface Bucket {
  id: string;
  name: BucketName;
  description: string;
  alertCount: number;
  openTasks: number;
  sopCount: number;
  status: BucketStatus;
}

export interface Sop {
  id: string;
  title: string;
  bucket: BucketName;
  lastReviewed: string;
  owner: string;
  status: SopStatus;
}

export interface Project {
  id: string;
  name: string;
  bucket: BucketName;
  status: ProjectStatus;
  progress: number;
  owner: string;
  dueDate: string;
}

export interface ActivityEvent {
  id: string;
  type: ActivityEventType;
  description: string;
  timestamp: string;
  user: string;
  bucket: BucketName;
}
