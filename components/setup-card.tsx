export function SetupCard() {
  return (
    <div className="panel-strong animate-rise rounded-[2rem] border border-line p-6 text-sm text-muted shadow-2xl shadow-foreground/8">
      <p className="font-mono text-xs uppercase tracking-[0.28em] text-accent-strong">
        Supabase-oppsett mangler
      </p>
      <h2 className="mt-3 text-2xl font-semibold text-foreground">Koble til database og auth</h2>
      <ol className="mt-4 space-y-3 leading-7">
        <li>1. Opprett et Supabase-prosjekt og hent URL, publishable key og service role key.</li>
        <li>2. Kopier `.env.example` til `.env.local` og fyll inn verdiene.</li>
        <li>3. Kjør SQL-filen i `supabase/migrations` i Supabase SQL Editor.</li>
        <li>4. Legg inn `http://localhost:3000/auth/callback` og Vercel-URL som redirect URLs.</li>
        <li>5. Sett `AUTHORIZED_EMAILS` for å låse appen til riktige brukere.</li>
      </ol>
    </div>
  );
}
