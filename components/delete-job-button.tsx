"use client";

import { deleteJobAction } from "@/lib/actions/jobs";

import { SubmitButton } from "@/components/submit-button";

export function DeleteJobButton({ jobId, vehicleId }: { jobId: string; vehicleId: string }) {
  return (
    <form
      action={deleteJobAction}
      onSubmit={(event) => {
        if (!window.confirm("Slette denne jobben?")) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="job_id" value={jobId} />
      <input type="hidden" name="vehicle_id" value={vehicleId} />
      <SubmitButton pendingText="Sletter jobb" variant="ghost" className="w-full sm:w-auto">
        Slett jobb
      </SubmitButton>
    </form>
  );
}
