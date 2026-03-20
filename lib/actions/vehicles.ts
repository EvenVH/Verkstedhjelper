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
import { vehicleSchema } from "@/lib/validation";

type NormalizedVehiclePayload =
  | {
      data: {
        make: string;
        model: string;
        notes: string | null;
        odometer_km: number | null;
        registration_number: string;
        vin: string | null;
        year: number | null;
      };
      fields: Record<string, string>;
    }
  | {
      error: ActionState;
    };

function normalizeVehiclePayload(formData: FormData): NormalizedVehiclePayload {
  const rawFields = {
    registration_number: String(formData.get("registration_number") ?? ""),
    make: String(formData.get("make") ?? ""),
    model: String(formData.get("model") ?? ""),
    year: String(formData.get("year") ?? ""),
    vin: String(formData.get("vin") ?? ""),
    odometer_km: String(formData.get("odometer_km") ?? ""),
    notes: String(formData.get("notes") ?? ""),
  };
  const parsed = vehicleSchema.safeParse(rawFields);

  if (!parsed.success) {
    return { error: actionStateFromZodError(parsed.error, rawFields) };
  }

  return {
    data: {
      ...parsed.data,
      registration_number: parsed.data.registration_number.toUpperCase(),
      vin: parsed.data.vin?.toUpperCase() ?? null,
      year: parsed.data.year ?? null,
      odometer_km: parsed.data.odometer_km ?? null,
      notes: parsed.data.notes ?? null,
    },
    fields: rawFields,
  };
}

export async function createVehicleAction(
  previousState: ActionState = initialActionState,
  formData: FormData,
): Promise<ActionState> {
  void previousState;

  const user = await requireUser();
  const normalized = normalizeVehiclePayload(formData);

  if ("error" in normalized) {
    return normalized.error;
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("vehicles")
    .insert({
      ...normalized.data,
      owner_id: user.id,
    })
    .select("id")
    .single();

  if (error) {
    return actionStateFromError(error.message, normalized.fields);
  }

  revalidatePath("/biler");
  redirect(`/biler/${data.id}`);
}

export async function updateVehicleAction(
  previousState: ActionState = initialActionState,
  formData: FormData,
): Promise<ActionState> {
  void previousState;

  const user = await requireUser();
  const vehicleId = String(formData.get("vehicle_id") ?? "");

  if (!z.string().uuid().safeParse(vehicleId).success) {
    return actionStateFromError("Fant ikke bilen som skulle oppdateres.");
  }

  const normalized = normalizeVehiclePayload(formData);

  if ("error" in normalized) {
    return normalized.error;
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase
    .from("vehicles")
    .update(normalized.data)
    .eq("id", vehicleId)
    .eq("owner_id", user.id);

  if (error) {
    return actionStateFromError(error.message, normalized.fields);
  }

  revalidatePath("/biler");
  revalidatePath(`/biler/${vehicleId}`);

  return {
    success: true,
    fields: normalized.fields,
    message: "Bilinformasjonen er lagret.",
  };
}

export async function deleteVehicleAction(formData: FormData) {
  const user = await requireUser();
  const vehicleId = String(formData.get("vehicle_id") ?? "");

  if (!z.string().uuid().safeParse(vehicleId).success) {
    redirect("/biler");
  }

  const supabase = await createServerSupabaseClient();
  await supabase.from("vehicles").delete().eq("id", vehicleId).eq("owner_id", user.id);

  revalidatePath("/biler");
  redirect("/biler");
}
