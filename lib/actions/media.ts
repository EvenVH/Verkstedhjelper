"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { requireUser } from "@/lib/data";
import { WORKSHOP_MEDIA_BUCKET } from "@/lib/constants";
import {
  actionStateFromError,
  actionStateFromZodError,
  initialActionState,
  type ActionState,
} from "@/lib/forms";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { slugifyFileName } from "@/lib/utils";
import { mediaSchema, validateImageFile } from "@/lib/validation";

export async function uploadMediaAction(
  previousState: ActionState = initialActionState,
  formData: FormData,
): Promise<ActionState> {
  void previousState;

  const user = await requireUser();
  const rawFields = {
    caption: String(formData.get("caption") ?? ""),
    job_id: String(formData.get("job_id") ?? ""),
    vehicle_id: String(formData.get("vehicle_id") ?? ""),
  };
  const parsed = mediaSchema.safeParse(rawFields);

  if (!parsed.success) {
    return actionStateFromZodError(parsed.error, rawFields);
  }

  const file = formData.get("file");
  const image = file instanceof File ? file : null;

  if (!image) {
    return actionStateFromError("Velg et bilde først", rawFields);
  }

  const fileError = validateImageFile(image);

  if (fileError) {
    return actionStateFromError(fileError, rawFields);
  }

  const supabase = await createServerSupabaseClient();
  const safeName = slugifyFileName(image.name || "bilde.jpg") || "bilde.jpg";
  const basePath = parsed.data.job_id
    ? `${user.id}/jobs/${parsed.data.job_id}`
    : `${user.id}/vehicles/${parsed.data.vehicle_id}`;
  const storagePath = `${basePath}/${crypto.randomUUID()}-${safeName}`;
  const { error: uploadError } = await supabase.storage
    .from(WORKSHOP_MEDIA_BUCKET)
    .upload(storagePath, image, {
      cacheControl: "3600",
      contentType: image.type,
      upsert: false,
    });

  if (uploadError) {
    return actionStateFromError(uploadError.message, rawFields);
  }

  const { error: insertError } = await supabase.from("media_assets").insert({
    caption: parsed.data.caption ?? null,
    job_id: parsed.data.job_id ?? null,
    owner_id: user.id,
    storage_path: storagePath,
    vehicle_id: parsed.data.vehicle_id ?? null,
  });

  const vehicleIdForRedirect = parsed.data.vehicle_id ?? String(formData.get("vehicle_id_fallback") ?? "");

  if (insertError) {
    await supabase.storage.from(WORKSHOP_MEDIA_BUCKET).remove([storagePath]);
    return actionStateFromError(insertError.message, rawFields);
  }

  if (vehicleIdForRedirect) {
    revalidatePath(`/biler/${vehicleIdForRedirect}`);
  }

  return {
    success: true,
    fields: {
      ...rawFields,
      caption: "",
    },
    message: "Bildet er lastet opp.",
  };
}

export async function deleteMediaAction(formData: FormData) {
  const user = await requireUser();
  const mediaId = String(formData.get("media_id") ?? "");
  const vehicleId = String(formData.get("vehicle_id") ?? "");

  if (!z.string().uuid().safeParse(mediaId).success || !z.string().uuid().safeParse(vehicleId).success) {
    redirect("/biler");
  }

  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("media_assets")
    .select("storage_path")
    .eq("id", mediaId)
    .eq("owner_id", user.id)
    .maybeSingle();

  if (data?.storage_path) {
    await supabase.storage.from(WORKSHOP_MEDIA_BUCKET).remove([data.storage_path]);
  }

  await supabase.from("media_assets").delete().eq("id", mediaId).eq("owner_id", user.id);

  revalidatePath(`/biler/${vehicleId}`);
  redirect(`/biler/${vehicleId}`);
}
