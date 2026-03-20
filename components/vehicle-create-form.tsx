"use client";

import { useActionState } from "react";

import { createVehicleAction } from "@/lib/actions/vehicles";
import { fieldValue, initialActionState } from "@/lib/forms";

import { ActionFeedback } from "@/components/action-feedback";
import { SubmitButton } from "@/components/submit-button";

const inputClassName =
  "mt-2 w-full rounded-2xl border border-line bg-white/80 px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-accent focus:bg-white";
const textAreaClassName = `${inputClassName} min-h-32 resize-y`;

export function VehicleCreateForm() {
  const [state, formAction] = useActionState(createVehicleAction, initialActionState);

  return (
    <form action={formAction} className="panel-strong rounded-[2rem] border border-line p-5 shadow-xl shadow-foreground/6">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-accent-strong">Ny bil</p>
        <h2 className="mt-2 text-2xl font-semibold text-foreground">Legg til bil som er inne i verkstedet</h2>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-foreground">
          Reg.nr.
          <input name="registration_number" required defaultValue={fieldValue(state, "registration_number", "")} className={inputClassName} />
          {state.errors?.registration_number?.[0] ? <span className="mt-2 block text-sm text-danger">{state.errors.registration_number[0]}</span> : null}
        </label>
        <label className="text-sm font-medium text-foreground">
          Årsmodell
          <input name="year" inputMode="numeric" defaultValue={fieldValue(state, "year", "")} className={inputClassName} />
          {state.errors?.year?.[0] ? <span className="mt-2 block text-sm text-danger">{state.errors.year[0]}</span> : null}
        </label>
        <label className="text-sm font-medium text-foreground">
          Merke
          <input name="make" required defaultValue={fieldValue(state, "make", "")} className={inputClassName} />
          {state.errors?.make?.[0] ? <span className="mt-2 block text-sm text-danger">{state.errors.make[0]}</span> : null}
        </label>
        <label className="text-sm font-medium text-foreground">
          Modell
          <input name="model" required defaultValue={fieldValue(state, "model", "")} className={inputClassName} />
          {state.errors?.model?.[0] ? <span className="mt-2 block text-sm text-danger">{state.errors.model[0]}</span> : null}
        </label>
        <label className="text-sm font-medium text-foreground sm:col-span-2">
          VIN
          <input name="vin" defaultValue={fieldValue(state, "vin", "")} className={inputClassName} />
          {state.errors?.vin?.[0] ? <span className="mt-2 block text-sm text-danger">{state.errors.vin[0]}</span> : null}
        </label>
        <label className="text-sm font-medium text-foreground sm:col-span-2">
          Kilometerstand
          <input name="odometer_km" inputMode="numeric" defaultValue={fieldValue(state, "odometer_km", "")} className={inputClassName} />
          {state.errors?.odometer_km?.[0] ? <span className="mt-2 block text-sm text-danger">{state.errors.odometer_km[0]}</span> : null}
        </label>
        <label className="text-sm font-medium text-foreground sm:col-span-2">
          Notater
          <textarea name="notes" defaultValue={fieldValue(state, "notes", "")} className={textAreaClassName} />
          {state.errors?.notes?.[0] ? <span className="mt-2 block text-sm text-danger">{state.errors.notes[0]}</span> : null}
        </label>
      </div>

      <ActionFeedback state={state} className="mt-4" />

      <SubmitButton pendingText="Lagrer bil" className="mt-5 w-full">
        Lagre bil
      </SubmitButton>
    </form>
  );
}
