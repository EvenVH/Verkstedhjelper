"use client";

import { useActionState } from "react";

import { JOB_STATUS_OPTIONS } from "@/lib/constants";
import { updateJobAction } from "@/lib/actions/jobs";
import { fieldValue, initialActionState } from "@/lib/forms";
import type { Job } from "@/lib/types";

import { ActionFeedback } from "@/components/action-feedback";
import { SubmitButton } from "@/components/submit-button";

const inputClassName =
  "mt-2 w-full rounded-2xl border border-line bg-white/80 px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-accent focus:bg-white";
const textAreaClassName = `${inputClassName} min-h-28 resize-y`;

export function JobEditForm({ job }: { job: Job }) {
  const [state, formAction] = useActionState(updateJobAction, initialActionState);

  return (
    <form action={formAction} className="rounded-[1.5rem] border border-line/70 bg-white/55 p-4">
      <input type="hidden" name="job_id" value={job.id} />
      <input type="hidden" name="vehicle_id" value={job.vehicle_id} />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-foreground sm:col-span-2">
          Tittel
          <input name="title" required defaultValue={fieldValue(state, "title", job.title)} className={inputClassName} />
          {state.errors?.title?.[0] ? <span className="mt-2 block text-sm text-danger">{state.errors.title[0]}</span> : null}
        </label>
        <label className="text-sm font-medium text-foreground">
          Status
          <select name="status" defaultValue={fieldValue(state, "status", job.status)} className={inputClassName}>
            {JOB_STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <div className="rounded-2xl border border-line bg-background/60 px-4 py-3 text-sm text-muted">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-strong">Opprettet</p>
          <p className="mt-2 text-foreground">{new Intl.DateTimeFormat("nb-NO", { dateStyle: "medium" }).format(new Date(job.created_at))}</p>
        </div>
        <label className="text-sm font-medium text-foreground sm:col-span-2">
          Notat
          <textarea name="notes" defaultValue={fieldValue(state, "notes", job.notes)} className={textAreaClassName} />
          {state.errors?.notes?.[0] ? <span className="mt-2 block text-sm text-danger">{state.errors.notes[0]}</span> : null}
        </label>
      </div>

      <ActionFeedback state={state} className="mt-4" />

      <SubmitButton pendingText="Oppdaterer jobb" className="mt-4 w-full sm:w-auto">
        Lagre jobb
      </SubmitButton>
    </form>
  );
}
