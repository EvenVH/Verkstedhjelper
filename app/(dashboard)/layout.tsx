import Link from "next/link";

import { SignOutButton } from "@/components/sign-out-button";
import { requireUser } from "@/lib/data";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await requireUser();

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8">
      <header className="panel-strong sticky top-4 z-10 mb-6 rounded-[2rem] border border-line px-4 py-4 shadow-2xl shadow-foreground/6 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Link href="/biler" className="font-mono text-xs uppercase tracking-[0.32em] text-accent-strong">
              Verkstedhjelper
            </Link>
            <h1 className="mt-2 text-2xl font-semibold text-foreground">Privat arbeidsflate for verkstedet</h1>
            <p className="mt-2 text-sm leading-6 text-muted">
              Innlogget som {user.email ?? "ukjent bruker"}. Biler, jobber og bilder holdes kun tilgjengelig for godkjente brukere.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href="/biler" className="inline-flex min-h-11 items-center justify-center rounded-2xl border border-line px-4 py-3 text-sm font-semibold text-foreground hover:-translate-y-0.5 hover:bg-foreground/5">
              Gå til biler
            </Link>
            <SignOutButton />
          </div>
        </div>
      </header>
      <main className="pb-10">{children}</main>
    </div>
  );
}
