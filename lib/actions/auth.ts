"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import {
  actionStateFromError,
  actionStateFromZodError,
  initialActionState,
  type ActionState,
} from "@/lib/forms";
import { getAuthorizedEmails, isSupabaseConfigured } from "@/lib/env";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { loginSchema } from "@/lib/validation";

function getRequestOrigin(headersList: Headers) {
  const host = headersList.get("x-forwarded-host") ?? headersList.get("host");
  const protocol = headersList.get("x-forwarded-proto") ?? (host?.includes("localhost") ? "http" : "https");

  if (!host) {
    return null;
  }

  return `${protocol}://${host}`;
}

export async function sendMagicLinkAction(
  previousState: ActionState = initialActionState,
  formData: FormData,
): Promise<ActionState> {
  void previousState;

  if (!isSupabaseConfigured()) {
    return actionStateFromError("Supabase er ikke konfigurert ennå.");
  }

  const rawFields = {
    email: String(formData.get("email") ?? "").trim(),
  };
  const parsed = loginSchema.safeParse(rawFields);

  if (!parsed.success) {
    return actionStateFromZodError(parsed.error, rawFields);
  }

  const authorizedEmails = getAuthorizedEmails();

  if (authorizedEmails.length > 0 && !authorizedEmails.includes(parsed.data.email.toLowerCase())) {
    return actionStateFromError("Denne e-postadressen har ikke tilgang.", rawFields);
  }

  const origin = getRequestOrigin(await headers());

  if (!origin) {
    return actionStateFromError("Kunne ikke finne adressen til appen. Prøv igjen.", rawFields);
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.auth.signInWithOtp({
    email: parsed.data.email,
    options: {
      emailRedirectTo: `${origin}/auth/callback`,
      shouldCreateUser: true,
    },
  });

  if (error) {
    return actionStateFromError(error.message, rawFields);
  }

  return {
    success: true,
    fields: rawFields,
    message: "Innloggingslenke sendt. Sjekk e-posten og åpne lenken på samme enhet.",
  };
}

export async function signOutAction() {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    await supabase.auth.signOut();
  }

  redirect("/login");
}
