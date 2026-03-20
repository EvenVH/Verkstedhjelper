import { VehicleCard } from "@/components/vehicle-card";
import { VehicleCreateForm } from "@/components/vehicle-create-form";
import { listVehicles } from "@/lib/data";

export default async function VehiclesPage() {
  const vehicles = await listVehicles();

  return (
    <div className="grid gap-6 xl:grid-cols-[380px_minmax(0,1fr)]">
      <aside className="xl:sticky xl:top-32 xl:self-start">
        <VehicleCreateForm />
      </aside>

      <section className="space-y-5">
        <div className="panel rounded-[2rem] border border-line p-5 shadow-xl shadow-foreground/6">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-accent-strong">Biloversikt</p>
          <h2 className="mt-2 text-3xl font-semibold text-foreground">Aktive biler i verkstedet</h2>
          <p className="mt-3 text-sm leading-7 text-muted">
            Du har {vehicles.length} {vehicles.length === 1 ? "bil" : "biler"} registrert. Trykk på en bil for å se jobber, bilder og detaljer.
          </p>
        </div>

        {vehicles.length === 0 ? (
          <div className="panel-strong rounded-[2rem] border border-dashed border-line p-8 text-center shadow-xl shadow-foreground/6">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-accent-strong">Tomt verksted</p>
            <h3 className="mt-3 text-2xl font-semibold text-foreground">Ingen biler lagt inn ennå</h3>
            <p className="mt-3 text-sm leading-7 text-muted">
              Start med å legge inn den første bilen i skjemaet til venstre. Derfra kan du knytte jobber, notater og bilder til bilen.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            {vehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
