import clsx, { type ClassValue } from "clsx";

import type { JobStatus } from "@/lib/types";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatDate(value: string | null) {
  if (!value) {
    return "Ikke satt";
  }

  return new Intl.DateTimeFormat("nb-NO", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export function formatKilometers(value: number | null) {
  if (value === null) {
    return "Ikke registrert";
  }

  return `${new Intl.NumberFormat("nb-NO").format(value)} km`;
}

export function formatNullable(value: string | null) {
  return value?.trim() || "Ikke registrert";
}

export function jobStatusLabel(status: JobStatus) {
  switch (status) {
    case "done":
      return "Ferdig";
    case "in_progress":
      return "Pågår";
    case "open":
      return "Åpen";
  }
}

export function jobStatusClasses(status: JobStatus) {
  switch (status) {
    case "done":
      return "border-success/20 bg-success/12 text-success";
    case "in_progress":
      return "border-accent-strong/20 bg-accent-strong/12 text-accent-strong";
    case "open":
      return "border-accent/20 bg-accent/12 text-accent";
  }
}

export function slugifyFileName(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9.-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}
