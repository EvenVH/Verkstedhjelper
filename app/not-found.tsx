import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl items-center px-4 py-10 sm:px-6">
      <div className="panel-strong w-full rounded-[2rem] border border-line p-8 text-center shadow-2xl shadow-foreground/6">
        <p className="font-mono text-xs uppercase tracking-[0.32em] text-accent-strong">Fant ikke siden</p>
        <h1 className="mt-4 text-3xl font-semibold text-foreground">Det du leter etter finnes ikke</h1>
        <p className="mt-4 text-sm leading-7 text-muted">
          Bilen kan ha blitt slettet, eller lenken kan være feil. Gå tilbake til oversikten og prøv igjen.
        </p>
        <Link href="/biler" className="mt-6 inline-flex min-h-11 items-center justify-center rounded-2xl bg-accent px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/20 hover:-translate-y-0.5 hover:bg-[#b85f17]">
          Til biloversikten
        </Link>
      </div>
    </main>
  );
}
