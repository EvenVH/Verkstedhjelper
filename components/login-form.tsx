"use client";

import { useActionState } from "react";

import { sendMagicLinkAction } from "@/lib/actions/auth";
import { fieldValue, initialActionState } from "@/lib/forms";

import { ActionFeedback } from "@/components/action-feedback";
import { SubmitButton } from "@/components/submit-button";

const inputClassName =
  "mt-2 w-full rounded-2xl border border-line bg-white/80 px-4 py-3 text-base text-foreground outline-none ring-0 placeholder:text-muted focus:border-accent focus:bg-white";

export function LoginForm() {
  const [state, formAction] = useActionState(sendMagicLinkAction, initialActionState);

  return (
    <form action={formAction} className="panel-strong animate-rise rounded-[2rem] border border-line p-6 shadow-2xl shadow-foreground/8">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-accent-strong">Innlogging</p>
        <h2 className="mt-3 text-2xl font-semibold text-foreground">Logg inn med e-postlenke</h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Skriv inn e-postadressen som skal ha tilgang. Du får en sikker lenke uten passord.
        </p>
      </div>

      <label className="mt-6 block text-sm font-medium text-foreground">
        E-postadresse
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          defaultValue={fieldValue(state, "email", "")}
          className={inputClassName}
          placeholder="pappa@example.com"
        />
      </label>
      {state.errors?.email?.[0] ? <p className="mt-2 text-sm text-danger">{state.errors.email[0]}</p> : null}

      <ActionFeedback state={state} className="mt-4" />

      <SubmitButton pendingText="Sender lenke" className="mt-6 w-full">
        Send innloggingslenke
      </SubmitButton>
    </form>
  );
}
