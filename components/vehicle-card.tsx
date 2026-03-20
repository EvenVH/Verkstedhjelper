import Link from "next/link";

import type { Vehicle } from "@/lib/types";
import { formatDate, formatKilometers, formatNullable } from "@/lib/utils";

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  return (
    <Link
      href={`/biler/${vehicle.id}`}
      className="panel group animate-rise block rounded-[2rem] border border-line p-5 shadow-xl shadow-foreground/6"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-strong">
            {vehicle.registration_number}
          </p>
          <h3 className="mt-2 text-xl font-semibold text-foreground transition group-hover:text-accent">
            {vehicle.make} {vehicle.model}
          </h3>
        </div>
        <span className="rounded-full border border-line px-3 py-1 text-xs text-muted">
          {vehicle.year ?? "Ukjent år"}
        </span>
      </div>
      <dl className="mt-5 grid gap-3 text-sm text-muted sm:grid-cols-2">
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-[0.22em]">VIN</dt>
          <dd className="mt-1 text-foreground">{formatNullable(vehicle.vin)}</dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-[0.22em]">Kilometer</dt>
          <dd className="mt-1 text-foreground">{formatKilometers(vehicle.odometer_km)}</dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="font-mono text-[11px] uppercase tracking-[0.22em]">Sist oppdatert</dt>
          <dd className="mt-1 text-foreground">{formatDate(vehicle.updated_at)}</dd>
        </div>
      </dl>
    </Link>
  );
}
