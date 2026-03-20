create extension if not exists pgcrypto;

do $$
begin
  if not exists (
    select 1
    from pg_type
    where typname = 'job_status'
  ) then
    create type public.job_status as enum ('open', 'in_progress', 'done');
  end if;
end
$$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create table if not exists public.vehicles (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete cascade,
  registration_number text not null,
  make text not null,
  model text not null,
  year integer,
  vin text,
  odometer_km integer,
  notes text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint vehicles_year_check check (year is null or year between 1886 and 2101),
  constraint vehicles_odometer_check check (odometer_km is null or odometer_km >= 0)
);

create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  vehicle_id uuid not null references public.vehicles (id) on delete cascade,
  owner_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  notes text,
  status public.job_status not null default 'open',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  completed_at timestamptz
);

create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete cascade,
  vehicle_id uuid references public.vehicles (id) on delete cascade,
  job_id uuid references public.jobs (id) on delete cascade,
  storage_path text not null unique,
  caption text,
  created_at timestamptz not null default timezone('utc', now()),
  constraint media_assets_parent_check check (num_nonnulls(vehicle_id, job_id) = 1)
);

create index if not exists vehicles_owner_id_idx on public.vehicles (owner_id);
create index if not exists vehicles_updated_at_idx on public.vehicles (updated_at desc);
create index if not exists jobs_owner_id_idx on public.jobs (owner_id);
create index if not exists jobs_vehicle_id_idx on public.jobs (vehicle_id);
create index if not exists jobs_status_idx on public.jobs (status);
create index if not exists media_assets_owner_id_idx on public.media_assets (owner_id);
create index if not exists media_assets_vehicle_id_idx on public.media_assets (vehicle_id);
create index if not exists media_assets_job_id_idx on public.media_assets (job_id);

drop trigger if exists vehicles_set_updated_at on public.vehicles;
create trigger vehicles_set_updated_at
before update on public.vehicles
for each row
execute function public.set_updated_at();

drop trigger if exists jobs_set_updated_at on public.jobs;
create trigger jobs_set_updated_at
before update on public.jobs
for each row
execute function public.set_updated_at();

alter table public.vehicles enable row level security;
alter table public.jobs enable row level security;
alter table public.media_assets enable row level security;

drop policy if exists "vehicles_select_own" on public.vehicles;
create policy "vehicles_select_own"
on public.vehicles
for select
to authenticated
using (auth.uid() = owner_id);

drop policy if exists "vehicles_insert_own" on public.vehicles;
create policy "vehicles_insert_own"
on public.vehicles
for insert
to authenticated
with check (auth.uid() = owner_id);

drop policy if exists "vehicles_update_own" on public.vehicles;
create policy "vehicles_update_own"
on public.vehicles
for update
to authenticated
using (auth.uid() = owner_id)
with check (auth.uid() = owner_id);

drop policy if exists "vehicles_delete_own" on public.vehicles;
create policy "vehicles_delete_own"
on public.vehicles
for delete
to authenticated
using (auth.uid() = owner_id);

drop policy if exists "jobs_select_own" on public.jobs;
create policy "jobs_select_own"
on public.jobs
for select
to authenticated
using (auth.uid() = owner_id);

drop policy if exists "jobs_insert_own" on public.jobs;
create policy "jobs_insert_own"
on public.jobs
for insert
to authenticated
with check (auth.uid() = owner_id);

drop policy if exists "jobs_update_own" on public.jobs;
create policy "jobs_update_own"
on public.jobs
for update
to authenticated
using (auth.uid() = owner_id)
with check (auth.uid() = owner_id);

drop policy if exists "jobs_delete_own" on public.jobs;
create policy "jobs_delete_own"
on public.jobs
for delete
to authenticated
using (auth.uid() = owner_id);

drop policy if exists "media_select_own" on public.media_assets;
create policy "media_select_own"
on public.media_assets
for select
to authenticated
using (auth.uid() = owner_id);

drop policy if exists "media_insert_own" on public.media_assets;
create policy "media_insert_own"
on public.media_assets
for insert
to authenticated
with check (auth.uid() = owner_id);

drop policy if exists "media_update_own" on public.media_assets;
create policy "media_update_own"
on public.media_assets
for update
to authenticated
using (auth.uid() = owner_id)
with check (auth.uid() = owner_id);

drop policy if exists "media_delete_own" on public.media_assets;
create policy "media_delete_own"
on public.media_assets
for delete
to authenticated
using (auth.uid() = owner_id);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'workshop-media',
  'workshop-media',
  false,
  8388608,
  array['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "storage_select_own" on storage.objects;
create policy "storage_select_own"
on storage.objects
for select
to authenticated
using (
  bucket_id = 'workshop-media'
  and (storage.foldername(name))[1] = auth.uid()::text
);

drop policy if exists "storage_insert_own" on storage.objects;
create policy "storage_insert_own"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'workshop-media'
  and (storage.foldername(name))[1] = auth.uid()::text
);

drop policy if exists "storage_update_own" on storage.objects;
create policy "storage_update_own"
on storage.objects
for update
to authenticated
using (
  bucket_id = 'workshop-media'
  and (storage.foldername(name))[1] = auth.uid()::text
)
with check (
  bucket_id = 'workshop-media'
  and (storage.foldername(name))[1] = auth.uid()::text
);

drop policy if exists "storage_delete_own" on storage.objects;
create policy "storage_delete_own"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'workshop-media'
  and (storage.foldername(name))[1] = auth.uid()::text
);
