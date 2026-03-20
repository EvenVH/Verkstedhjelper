"use client";

import { deleteVehicleAction } from "@/lib/actions/vehicles";

import { SubmitButton } from "@/components/submit-button";

export function DeleteVehicleButton({ vehicleId }: { vehicleId: string }) {
  return (
    <form
      action={deleteVehicleAction}
      onSubmit={(event) => {
        if (!window.confirm("Slette bilen og alle tilknyttede jobber og bilder?")) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="vehicle_id" value={vehicleId} />
      <SubmitButton pendingText="Sletter bil" variant="danger" className="w-full sm:w-auto">
        Slett bil
      </SubmitButton>
    </form>
  );
}
