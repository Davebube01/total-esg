export type Scope = "Scope 1" | "Scope 2" | "Scope 3" | "S1" | "S2" | "S3";

export type Status = "submitted" | "pending" | "overdue";

export interface TrackerRow {
  cat: Scope;
  point: string;
  unit: string;
  status: Status;
}

export interface Entity {
  name: string;
  location: string;
  s1: number;
  s2: number;
  s3: number;
  s1pct: number;
  s2pct: number;
  s3pct: number;
  completed: number;
  total: number;
  driver: string;
  tracker: TrackerRow[];
}

export interface Factor {
  id: string;
  scope: string;
  desc: string;
  factor: string;
  unit: string;
  mult: number;
  std: string;
  entities: string[];
  tags: string[];
}

export interface GRISection {
  code: string;
  title: string;
  rows: GRIRow[];
  narrative: string;
}

export interface GRIRow {
  entity: string;
  sources: string;
  tco2e: number;
  pct: string;
  std: string;
  total?: boolean;
}

export interface IntensityMetric {
  label: string;
  val: string;
  unit: string;
}
