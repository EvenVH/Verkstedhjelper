"use client";

import { deleteMediaAction } from "@/lib/actions/media";

import { SubmitButton } from "@/components/submit-button";

export function DeleteMediaButton({ mediaId, vehicleId }: { mediaId: string; vehicleId: string }) {
  return (
    <form
      action={deleteMediaAction}
      onSubmit={(event) => {
        if (!window.confirm("Slette dette bildet?")) {
          event.preventDefault();
        }
      }}
      className="absolute right-3 top-3"
    >
      <input type="hidden" name="media_id" value={mediaId} />
      <input type="hidden" name="vehicle_id" value={vehicleId} />
      <SubmitButton pendingText="..." variant="ghost" className="min-h-9 rounded-full px-3 py-2 text-xs">
        Slett
      </SubmitButton>
    </form>
  );
}
