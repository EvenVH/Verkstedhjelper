import Link from "next/link";
import { redirect } from "next/navigation";

import { LoginForm } from "@/components/login-form";
import { SetupCard } from "@/components/setup-card";
import { isSupabaseConfigured } from "@/lib/env";
import { getSessionUser } from "@/lib/data";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string }>;
}) {
  const user = await getSessionUser();

  if (user) {
    redirect("/biler");
  }

  const { message } = await searchParams;
  const configured = isSupabaseConfigured();

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <section className="panel animate-rise rounded-[2.5rem] border border-line p-6 shadow-2xl shadow-foreground/6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.32em] text-accent-strong">Verkstedhjelper</p>
          <h1 className="mt-5 max-w-xl text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
            Hold orden på biler, jobber, bilder og notater uten å rote bort noe.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-muted sm:text-lg">
            Appen er laget som en privat arbeidsflate for verkstedet. Du kan legge inn biler, føre jobber fremover og samle dokumentasjon på ett sted.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-[1.75rem] border border-line bg-white/65 p-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-strong">Biler</p>
              <p className="mt-3 text-sm leading-6 text-muted">Egen side per bil med VIN, kilometer og verkstednotater.</p>
            </div>
            <div className="rounded-[1.75rem] border border-line bg-white/65 p-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-strong">Jobber</p>
              <p className="mt-3 text-sm leading-6 text-muted">Status på hva som er åpent, pågår eller er ferdig.</p>
            </div>
            <div className="rounded-[1.75rem] border border-line bg-white/65 p-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-strong">Bilder</p>
              <p className="mt-3 text-sm leading-6 text-muted">Private bilder på både bilnivå og jobbnivå.</p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3 text-sm text-muted">
            <span className="rounded-full border border-line px-3 py-1">Magic link-innlogging</span>
            <span className="rounded-full border border-line px-3 py-1">PostgreSQL via Supabase</span>
            <span className="rounded-full border border-line px-3 py-1">Vercel-klar</span>
          </div>

          <p className="mt-10 text-sm leading-7 text-muted">
            Tjenesten er bygget for å kunne kjøre på {" "}
            <Link href="https://vercel.com" className="font-semibold text-accent-strong underline-offset-4 hover:underline">
              Vercel
            </Link>{" "}
            med {" "}
            <Link href="https://supabase.com" className="font-semibold text-accent-strong underline-offset-4 hover:underline">
              Supabase
            </Link>{" "}
            som database, auth og fillagring.
          </p>
        </section>

        <section className="flex flex-col justify-center gap-4">
          {message ? (
            <div className="rounded-[1.75rem] border border-accent/20 bg-accent/10 px-5 py-4 text-sm text-accent-strong">
              {message}
            </div>
          ) : null}
          {configured ? <LoginForm /> : <SetupCard />}
        </section>
      </div>
    </main>
  );
}
