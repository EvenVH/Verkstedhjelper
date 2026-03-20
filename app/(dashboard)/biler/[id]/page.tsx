/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { notFound } from "next/navigation";

import { DeleteJobButton } from "@/components/delete-job-button";
import { DeleteMediaButton } from "@/components/delete-media-button";
import { DeleteVehicleButton } from "@/components/delete-vehicle-button";
import { JobCreateForm } from "@/components/job-create-form";
import { JobEditForm } from "@/components/job-edit-form";
import { MediaUploadForm } from "@/components/media-upload-form";
import { StatusPill } from "@/components/status-pill";
import { VehicleEditForm } from "@/components/vehicle-edit-form";
import { getVehicleDetail } from "@/lib/data";
import { formatDate, formatKilometers, formatNullable } from "@/lib/utils";

export default async function VehicleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const detail = await getVehicleDetail(id);

  if (!detail) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <section className="panel rounded-[2rem] border border-line p-5 shadow-xl shadow-foreground/6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <Link href="/biler" className="font-mono text-xs uppercase tracking-[0.28em] text-accent-strong">
              Tilbake til biloversikt
            </Link>
            <h2 className="mt-3 text-3xl font-semibold text-foreground sm:text-4xl">
              {detail.vehicle.make} {detail.vehicle.model}
            </h2>
            <p className="mt-2 text-sm leading-7 text-muted">
              Registrert som {detail.vehicle.registration_number}. Oppdatert {formatDate(detail.vehicle.updated_at)}.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-[1.5rem] border border-line bg-white/60 px-4 py-3 text-sm">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-strong">VIN</p>
              <p className="mt-2 text-foreground">{formatNullable(detail.vehicle.vin)}</p>
            </div>
            <div className="rounded-[1.5rem] border border-line bg-white/60 px-4 py-3 text-sm">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-strong">Kilometer</p>
              <p className="mt-2 text-foreground">{formatKilometers(detail.vehicle.odometer_km)}</p>
            </div>
            <div className="rounded-[1.5rem] border border-line bg-white/60 px-4 py-3 text-sm">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-strong">Jobber</p>
              <p className="mt-2 text-foreground">{detail.jobs.length}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <section className="space-y-6">
          <VehicleEditForm vehicle={detail.vehicle} />

          <div className="panel-strong rounded-[2rem] border border-line p-5 shadow-xl shadow-foreground/6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.28em] text-accent-strong">Bilbilder</p>
                <h3 className="mt-2 text-2xl font-semibold text-foreground">Dokumentasjon på bilen</h3>
              </div>
              <DeleteVehicleButton vehicleId={detail.vehicle.id} />
            </div>

            <div className="mt-5 grid gap-5 xl:grid-cols-[320px_minmax(0,1fr)]">
              <MediaUploadForm vehicleId={detail.vehicle.id} title="Last opp bilde på bilnivå" />

              <div className="grid gap-4 sm:grid-cols-2">
                {detail.vehicleMedia.length === 0 ? (
                  <div className="rounded-[1.5rem] border border-dashed border-line px-5 py-8 text-sm leading-7 text-muted sm:col-span-2">
                    Ingen bilder lastet opp ennå.
                  </div>
                ) : (
                  detail.vehicleMedia.map((asset) => (
                    <article key={asset.id} className="relative overflow-hidden rounded-[1.5rem] border border-line bg-white/60">
                      {asset.signed_url ? (
                        <img src={asset.signed_url} alt={asset.caption ?? "Bilbilde"} className="aspect-[4/3] w-full object-cover" />
                      ) : (
                        <div className="flex aspect-[4/3] items-center justify-center bg-background text-sm text-muted">Kunne ikke laste bilde</div>
                      )}
                      <DeleteMediaButton mediaId={asset.id} vehicleId={detail.vehicle.id} />
                      <div className="p-4 text-sm text-muted">
                        <p className="font-medium text-foreground">{asset.caption || "Uten bildetekst"}</p>
                        <p className="mt-1">Lastet opp {formatDate(asset.created_at)}</p>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {detail.jobs.length === 0 ? (
              <div className="panel-strong rounded-[2rem] border border-dashed border-line p-8 text-center shadow-xl shadow-foreground/6">
                <p className="font-mono text-xs uppercase tracking-[0.28em] text-accent-strong">Ingen jobber ennå</p>
                <p className="mt-3 text-sm leading-7 text-muted">
                  Legg inn den første jobben i panelet til høyre for å begynne å følge fremdriften på bilen.
                </p>
              </div>
            ) : null}

            {detail.jobs.map((job) => (
              <article key={job.id} className="panel-strong rounded-[2rem] border border-line p-5 shadow-xl shadow-foreground/6">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.28em] text-accent-strong">Jobb</p>
                    <h3 className="mt-2 text-2xl font-semibold text-foreground">{job.title}</h3>
                    <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-muted">
                      <StatusPill status={job.status} />
                      <span>Opprettet {formatDate(job.created_at)}</span>
                      <span>Ferdig {formatDate(job.completed_at)}</span>
                    </div>
                  </div>
                  <DeleteJobButton jobId={job.id} vehicleId={detail.vehicle.id} />
                </div>

                <p className="mt-4 rounded-[1.5rem] border border-line bg-white/55 px-4 py-4 text-sm leading-7 text-muted">
                  {job.notes || "Ingen notater på denne jobben ennå."}
                </p>

                <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
                  <div className="space-y-4">
                    <JobEditForm job={job} />
                    <div className="grid gap-4 sm:grid-cols-2">
                      {job.media.length === 0 ? (
                        <div className="rounded-[1.5rem] border border-dashed border-line px-5 py-8 text-sm leading-7 text-muted sm:col-span-2">
                          Ingen bilder på denne jobben ennå.
                        </div>
                      ) : (
                        job.media.map((asset) => (
                          <article key={asset.id} className="relative overflow-hidden rounded-[1.5rem] border border-line bg-white/60">
                            {asset.signed_url ? (
                              <img src={asset.signed_url} alt={asset.caption ?? "Jobbbilde"} className="aspect-[4/3] w-full object-cover" />
                            ) : (
                              <div className="flex aspect-[4/3] items-center justify-center bg-background text-sm text-muted">Kunne ikke laste bilde</div>
                            )}
                            <DeleteMediaButton mediaId={asset.id} vehicleId={detail.vehicle.id} />
                            <div className="p-4 text-sm text-muted">
                              <p className="font-medium text-foreground">{asset.caption || "Uten bildetekst"}</p>
                              <p className="mt-1">Lastet opp {formatDate(asset.created_at)}</p>
                            </div>
                          </article>
                        ))
                      )}
                    </div>
                  </div>

                  <MediaUploadForm vehicleId={detail.vehicle.id} jobId={job.id} title="Legg til bilde på jobben" />
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="xl:sticky xl:top-32 xl:self-start">
          <JobCreateForm vehicleId={detail.vehicle.id} />
        </aside>
      </div>
    </div>
  );
}
