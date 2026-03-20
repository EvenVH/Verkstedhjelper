import { z } from "zod";

const blankToUndefined = (value: unknown) => {
  if (typeof value === "string" && value.trim() === "") {
    return undefined;
  }

  return value;
};

const numberField = z.preprocess((value) => {
  const nextValue = blankToUndefined(value);

  if (nextValue === undefined) {
    return undefined;
  }

  if (typeof nextValue === "number") {
    return nextValue;
  }

  if (typeof nextValue === "string") {
    const parsed = Number(nextValue);
    return Number.isFinite(parsed) ? parsed : nextValue;
  }

  return nextValue;
}, z.number().int().nonnegative().optional());

const optionalTextField = (max: number) =>
  z.preprocess(
    blankToUndefined,
    z.string().trim().max(max, `Kan ikke være lengre enn ${max} tegn`).optional(),
  );

export const vehicleSchema = z.object({
  registration_number: z
    .string()
    .trim()
    .min(1, "Registreringsnummer er påkrevd")
    .max(20, "Registreringsnummer er for langt"),
  make: z.string().trim().min(1, "Merke er påkrevd").max(80, "Merke er for langt"),
  model: z.string().trim().min(1, "Modell er påkrevd").max(80, "Modell er for lang"),
  year: numberField.refine(
    (value) =>
      value === undefined || (value >= 1886 && value <= new Date().getFullYear() + 1),
    "Ugyldig årsmodell",
  ),
  vin: optionalTextField(64),
  odometer_km: numberField,
  notes: optionalTextField(5000),
});

export const jobStatusSchema = z.enum(["open", "in_progress", "done"]);

export const jobSchema = z.object({
  title: z.string().trim().min(1, "Tittel er påkrevd").max(120, "Tittel er for lang"),
  notes: optionalTextField(5000),
  status: jobStatusSchema,
});

export const loginSchema = z.object({
  email: z.string().trim().email("Skriv inn en gyldig e-postadresse"),
});

export const mediaSchema = z
  .object({
    caption: optionalTextField(200),
    job_id: z.preprocess(blankToUndefined, z.string().uuid().optional()),
    vehicle_id: z.preprocess(blankToUndefined, z.string().uuid().optional()),
  })
  .refine((value) => Number(Boolean(value.job_id)) + Number(Boolean(value.vehicle_id)) === 1, {
    message: "Bilde må knyttes til enten en bil eller en jobb",
    path: ["vehicle_id"],
  });

export function validateImageFile(file: File | null) {
  if (!file || file.size === 0) {
    return "Velg et bilde først";
  }

  if (!file.type.startsWith("image/")) {
    return "Kun bildefiler er tillatt";
  }

  if (file.size > 8 * 1024 * 1024) {
    return "Bildet kan ikke være større enn 8 MB";
  }

  return null;
}
