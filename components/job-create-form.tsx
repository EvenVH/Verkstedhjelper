"use client";

import { useActionState, useEffect, useRef } from "react";

import { JOB_STATUS_OPTIONS } from "@/lib/constants";
import { createJobAction } from "@/lib/actions/jobs";
import { fieldValue, initialActionState } from "@/lib/forms";

import { ActionFeedback } from "@/components/action-feedback";
import { SubmitButton } from "@/components/submit-button";

const inputClassName =
  "mt-2 w-full rounded-2xl border border-line bg-white/80 px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-accent focus:bg-white";
const textAreaClassName = `${inputClassName} min-h-28 resize-y`;

export function JobCreateForm({ vehicleId }: { vehicleId: string }) {
  const [state, formAction] = useActionState(createJobAction, initialActionState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
    }
  }, [state.success]);

  return (
    <form ref={formRef} action={formAction} className="panel-strong rounded-[2rem] border border-line p-5 shadow-xl shadow-foreground/6">
      <input type="hidden" name="vehicle_id" value={vehicleId} />
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-accent-strong">Ny jobb</p>
        <h2 className="mt-2 text-2xl font-semibold text-foreground">Legg til en jobb på bilen</h2>
      </div>

      <label className="mt-5 block text-sm font-medium text-foreground">
        Tittel
        <input name="title" required defaultValue={fieldValue(state, "title", "")} className={inputClassName} />
        {state.errors?.title?.[0] ? <span className="mt-2 block text-sm text-danger">{state.errors.title[0]}</span> : null}
      </label>

      <label className="mt-4 block text-sm font-medium text-foreground">
        Status
        <select name="status" defaultValue={fieldValue(state, "status", "open")} className={inputClassName}>
          {JOB_STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <label className="mt-4 block text-sm font-medium text-foreground">
        Notat
        <textarea name="notes" defaultValue={fieldValue(state, "notes", "")} className={textAreaClassName} />
        {state.errors?.notes?.[0] ? <span className="mt-2 block text-sm text-danger">{state.errors.notes[0]}</span> : null}
      </label>

      <ActionFeedback state={state} className="mt-4" />

      <SubmitButton pendingText="Lagrer jobb" className="mt-5 w-full">
        Lagre jobb
      </SubmitButton>
    </form>
  );
}
