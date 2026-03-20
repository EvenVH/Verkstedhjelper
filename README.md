# Verkstedhjelper

Privat verkstedapp for å holde oversikt over biler, jobber, notater og bilder. Appen er bygget med `Next.js`, `TypeScript`, `Tailwind CSS`, `Supabase` og er klar for deploy på `Vercel`.

## Innhold i v1

- Innlogging med magic link via Supabase Auth
- Biloversikt med oppretting, redigering og sletting
- Jobber per bil med status `open`, `in_progress` og `done`
- Notater og kilometer/VIN på hver bil
- Private bilder på både bilnivå og jobbnivå
- PostgreSQL-tabeller, storage-bucket og Row Level Security fra start

## Lokal oppstart

1. Installer avhengigheter hvis du ikke allerede har dem:
   ```bash
   npm install
   ```
2. Kopier `.env.example` til `.env.local` og fyll inn:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
   SUPABASE_SERVICE_ROLE_KEY=
   AUTHORIZED_EMAILS=pappa@example.com
   E2E_TEST_EMAIL=pappa@example.com
   ```
3. Kjør SQL-filen i `supabase/migrations/202603081610_init.sql` i Supabase SQL Editor.
4. Opprett redirect URLs i Supabase Auth:
   - `http://localhost:3000/auth/callback`
   - Vercel-URL-en din, for eksempel `https://verkstedhjelper.vercel.app/auth/callback`
5. Start appen:
   ```bash
   npm run dev
   ```

## Supabase-oppsett

- Opprett et nytt prosjekt i Supabase med PostgreSQL.
- Kjør migrasjonen fra `supabase/migrations`.
- Storage-bucketen `workshop-media` opprettes av SQL-filen og settes som privat.
- RLS-policyene begrenser tabeller og lagrede filer til `auth.uid()`.
- `AUTHORIZED_EMAILS` er anbefalt for å gjøre appen privat fra første dag.

## Vercel

- Opprett nytt prosjekt i Vercel og pek det mot denne mappen.
- Legg inn de samme miljøvariablene som i `.env.local`.
- Sørg for at Vercel-domenet er lagt inn under Auth redirect URLs i Supabase.

## Kvalitetssikring

```bash
npm run lint
npm run typecheck
```

For ende-til-ende-testen trenger du også en Chromium-installasjon til Playwright:

```bash
npx playwright install chromium
npm run test:e2e
```

E2E-testen bruker `SUPABASE_SERVICE_ROLE_KEY` og `E2E_TEST_EMAIL` til å generere en magic link automatisk og går gjennom innlogging, oppretting av bil og oppretting av jobb.
