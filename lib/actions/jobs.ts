"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { requireUser } from "@/lib/data";
import {
  actionStateFromError,
  actionStateFromZodError,
  initialActionState,
  type ActionState,
} from "@/lib/forms";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { jobSchema } from "@/lib/validation";

type NormalizedJobPayload =
  | {
      data: {
        completed_at: string | null;
        notes: string | null;
        status: "done" | "in_progress" | "open";
        title: string;
      };
      fields: Record<string, string>;
    }
  | {
      error: ActionState;
    };

function normalizeJobPayload(formData: FormData): NormalizedJobPayload {
  const rawFields = {
    title: String(formData.get("title") ?? ""),
    notes: String(formData.get("notes") ?? ""),
    status: String(formData.get("status") ?? "open"),
  };
  const parsed = jobSchema.safeParse(rawFields);

  if (!parsed.success) {
    return { error: actionStateFromZodError(parsed.error, rawFields) };
  }

  return {
    data: {
      ...parsed.data,
      notes: parsed.data.notes ?? null,
      completed_at: parsed.data.status === "done" ? new Date().toISOString() : null,
    },
    fields: rawFields,
  };
}

export async function createJobAction(
  previousState: ActionState = initialActionState,
  formData: FormData,
): Promise<ActionState> {
  void previousState;

  const user = await requireUser();
  const vehicleId = String(formData.get("vehicle_id") ?? "");

  if (!z.string().uuid().safeParse(vehicleId).success) {
    return actionStateFromError("Fant ikke bilen som jobben skulle knyttes til.");
  }

  const normalized = normalizeJobPayload(formData);

  if ("error" in normalized) {
    return normalized.error;
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from("jobs").insert({
    ...normalized.data,
    owner_id: user.id,
    vehicle_id: vehicleId,
  });

  if (error) {
    return actionStateFromError(error.message, normalized.fields);
  }

  revalidatePath(`/biler/${vehicleId}`);

  return {
    success: true,
    fields: {
      title: "",
      notes: "",
      status: "open",
    },
    message: "Jobben er lagt til.",
  };
}

export async function updateJobAction(
  previousState: ActionState = initialActionState,
  formData: FormData,
): Promise<ActionState> {
  void previousState;

  const user = await requireUser();
  const jobId = String(formData.get("job_id") ?? "");
  const vehicleId = String(formData.get("vehicle_id") ?? "");

  if (!z.string().uuid().safeParse(jobId).success || !z.string().uuid().safeParse(vehicleId).success) {
    return actionStateFromError("Fant ikke jobben som skulle oppdateres.");
  }

  const normalized = normalizeJobPayload(formData);

  if ("error" in normalized) {
    return normalized.error;
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase
    .from("jobs")
    .update(normalized.data)
    .eq("id", jobId)
    .eq("owner_id", user.id)
    .eq("vehicle_id", vehicleId);

  if (error) {
    return actionStateFromError(error.message, normalized.fields);
  }

  revalidatePath(`/biler/${vehicleId}`);

  return {
    success: true,
    fields: normalized.fields,
    message: "Jobben er oppdatert.",
  };
}

export async function deleteJobAction(formData: FormData) {
  const user = await requireUser();
  const jobId = String(formData.get("job_id") ?? "");
  const vehicleId = String(formData.get("vehicle_id") ?? "");

  if (!z.string().uuid().safeParse(jobId).success || !z.string().uuid().safeParse(vehicleId).success) {
    redirect("/biler");
  }

  const supabase = await createServerSupabaseClient();
  await supabase.from("jobs").delete().eq("id", jobId).eq("owner_id", user.id);

  revalidatePath(`/biler/${vehicleId}`);
  redirect(`/biler/${vehicleId}`);
}
