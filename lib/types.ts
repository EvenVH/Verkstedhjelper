export type JobStatus = "done" | "in_progress" | "open";

export type Vehicle = {
  created_at: string;
  id: string;
  make: string;
  model: string;
  notes: string | null;
  odometer_km: number | null;
  owner_id: string;
  registration_number: string;
  updated_at: string;
  vin: string | null;
  year: number | null;
};

export type Job = {
  completed_at: string | null;
  created_at: string;
  id: string;
  notes: string | null;
  owner_id: string;
  status: JobStatus;
  title: string;
  updated_at: string;
  vehicle_id: string;
};

export type MediaAsset = {
  caption: string | null;
  created_at: string;
  id: string;
  job_id: string | null;
  owner_id: string;
  signed_url: string | null;
  storage_path: string;
  vehicle_id: string | null;
};
