export interface StackCategory {
  name: string;
  tags: string[];
}

export interface LogEntry {
  timestamp: string;
  role: string;
  org: string;
  bullets: string[];
}

export type Severity = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";

export interface Incident {
  id: string;
  severity: Severity;
  title: string;
  description: string;
  stack: string[];
  status: "RESOLVED" | "MONITORING" | "OPEN";
}

export interface EducationEntry {
  degree: string;
  school: string;
}

export interface ConnectLink {
  key: string;
  value: string;
  href?: string;
  copyable?: boolean;
}
