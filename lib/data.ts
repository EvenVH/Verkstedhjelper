import type { User } from "@supabase/supabase-js";
import { redirect } from "next/navigation";

import { WORKSHOP_MEDIA_BUCKET } from "@/lib/constants";
import { isSupabaseConfigured } from "@/lib/env";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Job, MediaAsset, Vehicle } from "@/lib/types";

type StoredMediaAsset = Omit<MediaAsset, "signed_url">;

export type VehicleDetail = {
  jobs: Array<Job & { media: MediaAsset[] }>;
  vehicle: Vehicle;
  vehicleMedia: MediaAsset[];
};

export async function getSessionUser(): Promise<User | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return user;
}

export async function requireUser() {
  const user = await getSessionUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}

export async function listVehicles() {
  const user = await requireUser();
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("vehicles")
    .select("*")
    .eq("owner_id", user.id)
    .order("updated_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as Vehicle[];
}

export async function getVehicleDetail(vehicleId: string): Promise<VehicleDetail | null> {
  const user = await requireUser();
  const supabase = await createServerSupabaseClient();
  const { data: vehicle, error: vehicleError } = await supabase
    .from("vehicles")
    .select("*")
    .eq("id", vehicleId)
    .eq("owner_id", user.id)
    .maybeSingle();

  if (vehicleError) {
    throw new Error(vehicleError.message);
  }

  if (!vehicle) {
    return null;
  }

  const { data: jobs, error: jobsError } = await supabase
    .from("jobs")
    .select("*")
    .eq("vehicle_id", vehicleId)
    .eq("owner_id", user.id)
    .order("created_at", { ascending: false });

  if (jobsError) {
    throw new Error(jobsError.message);
  }

  const { data: vehicleMedia, error: vehicleMediaError } = await supabase
    .from("media_assets")
    .select("*")
    .eq("vehicle_id", vehicleId)
    .eq("owner_id", user.id)
    .order("created_at", { ascending: false });

  if (vehicleMediaError) {
    throw new Error(vehicleMediaError.message);
  }

  const typedJobs = (jobs ?? []) as Job[];
  const typedVehicleMedia = (vehicleMedia ?? []) as StoredMediaAsset[];
  const jobIds = typedJobs.map((job) => job.id);
  const jobMediaResult = jobIds.length
    ? await supabase
        .from("media_assets")
        .select("*")
        .in("job_id", jobIds)
        .eq("owner_id", user.id)
        .order("created_at", { ascending: false })
    : null;

  if (jobMediaResult?.error) {
    throw new Error(jobMediaResult.error.message);
  }

  const typedJobMedia = ((jobMediaResult?.data ?? []) as StoredMediaAsset[]) ?? [];
  const signedVehicleMedia = await withSignedUrls(typedVehicleMedia);
  const signedJobMedia = await withSignedUrls(typedJobMedia);
  const mediaByJob = new Map<string, MediaAsset[]>();

  signedJobMedia.forEach((item) => {
    if (!item.job_id) {
      return;
    }

    mediaByJob.set(item.job_id, [...(mediaByJob.get(item.job_id) ?? []), item]);
  });

  return {
    vehicle: vehicle as Vehicle,
    vehicleMedia: signedVehicleMedia,
    jobs: typedJobs.map((job) => ({
      ...job,
      media: mediaByJob.get(job.id) ?? [],
    })),
  };
}

async function withSignedUrls(assets: StoredMediaAsset[]) {
  const supabase = await createServerSupabaseClient();

  return Promise.all(
    assets.map(async (asset) => {
      const { data } = await supabase.storage
        .from(WORKSHOP_MEDIA_BUCKET)
        .createSignedUrl(asset.storage_path, 60 * 60);

      return {
        ...asset,
        signed_url: data?.signedUrl ?? null,
      } satisfies MediaAsset;
    }),
  );
}
