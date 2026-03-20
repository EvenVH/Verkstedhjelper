import type { z } from "zod";

export type ActionState = {
  errors?: Record<string, string[] | undefined>;
  fields?: Record<string, string>;
  message?: string;
  success: boolean;
};

export const initialActionState: ActionState = {
  success: false,
};

export function actionStateFromZodError(
  error: z.ZodError,
  fields: Record<string, string>,
  message = "Sjekk feltene og prøv igjen.",
): ActionState {
  return {
    success: false,
    message,
    fields,
    errors: error.flatten().fieldErrors,
  };
}

export function actionStateFromError(
  message: string,
  fields?: Record<string, string>,
): ActionState {
  return {
    success: false,
    message,
    fields,
  };
}

export function fieldValue(
  state: ActionState,
  name: string,
  fallback: string | number | null | undefined,
) {
  const fromState = state.fields?.[name];

  if (fromState !== undefined) {
    return fromState;
  }

  return fallback ?? "";
}
