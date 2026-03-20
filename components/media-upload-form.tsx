"use client";

import { useActionState, useEffect, useRef } from "react";

import { uploadMediaAction } from "@/lib/actions/media";
import { fieldValue, initialActionState } from "@/lib/forms";

import { ActionFeedback } from "@/components/action-feedback";
import { SubmitButton } from "@/components/submit-button";

const inputClassName =
  "mt-2 w-full rounded-2xl border border-line bg-white/80 px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-accent focus:bg-white";

export function MediaUploadForm({
  jobId,
  title,
  vehicleId,
}: {
  jobId?: string;
  title: string;
  vehicleId: string;
}) {
  const [state, formAction] = useActionState(uploadMediaAction, initialActionState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
    }
  }, [state.success]);

  return (
    <form ref={formRef} action={formAction} className="rounded-[1.5rem] border border-line/70 bg-white/55 p-4">
      <input type="hidden" name="vehicle_id" value={jobId ? "" : vehicleId} />
      <input type="hidden" name="job_id" value={jobId ?? ""} />
      <input type="hidden" name="vehicle_id_fallback" value={vehicleId} />

      <div className="flex flex-col gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-strong">Bilder</p>
          <h3 className="mt-1 text-lg font-semibold text-foreground">{title}</h3>
        </div>

        <label className="text-sm font-medium text-foreground">
          Velg bilde
          <input name="file" type="file" accept="image/*" className={`${inputClassName} file:mr-4 file:rounded-xl file:border-0 file:bg-foreground file:px-4 file:py-2 file:text-sm file:font-semibold file:text-background`} />
        </label>

        <label className="text-sm font-medium text-foreground">
          Bildetekst
          <input name="caption" defaultValue={fieldValue(state, "caption", "")} className={inputClassName} placeholder="F.eks. før bytte av bremser" />
          {state.errors?.caption?.[0] ? <span className="mt-2 block text-sm text-danger">{state.errors.caption[0]}</span> : null}
          {state.errors?.vehicle_id?.[0] ? <span className="mt-2 block text-sm text-danger">{state.errors.vehicle_id[0]}</span> : null}
        </label>
      </div>

      <ActionFeedback state={state} className="mt-4" />

      <SubmitButton pendingText="Laster opp" className="mt-4 w-full sm:w-auto">
        Last opp bilde
      </SubmitButton>
    </form>
  );
}
