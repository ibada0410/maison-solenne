-- Maison Solenne — admin panel schema.
-- Run once in the Supabase project's SQL editor (Dashboard → SQL → New query).
-- The app inserts the baseline content itself on first boot, so no seed rows here.

-- ── Content tables ───────────────────────────────────────────────────────────
-- Each stores the whole object as jsonb; filtering happens in the app (tiny data).

create table if not exists public.products (
  slug        text primary key,
  data        jsonb not null,
  sort        integer not null default 0,
  updated_at  timestamptz not null default now()
);

create table if not exists public.collections (
  slug        text primary key,
  data        jsonb not null,
  sort        integer not null default 0,
  updated_at  timestamptz not null default now()
);

create table if not exists public.journal (
  slug        text primary key,
  data        jsonb not null,
  sort        bigint not null default 0,
  updated_at  timestamptz not null default now()
);

create table if not exists public.image_slots (
  slot        text primary key,
  data        jsonb not null,
  updated_at  timestamptz not null default now()
);

create table if not exists public.site_settings (
  key         text primary key,
  value       jsonb not null,
  updated_at  timestamptz not null default now()
);

create table if not exists public.messages (
  id          uuid primary key default gen_random_uuid(),
  kind        text not null check (kind in ('appointment','newsletter','contact')),
  payload     jsonb not null default '{}'::jsonb,
  read        boolean not null default false,
  created_at  timestamptz not null default now()
);

create index if not exists messages_created_idx on public.messages (created_at desc);

-- ── Row Level Security ───────────────────────────────────────────────────────
-- Enabled with NO policies: anon / authenticated get nothing. The app only ever
-- talks to these tables with the service-role key, which bypasses RLS.

alter table public.products      enable row level security;
alter table public.collections   enable row level security;
alter table public.journal       enable row level security;
alter table public.image_slots   enable row level security;
alter table public.site_settings enable row level security;
alter table public.messages      enable row level security;

-- ── Storage bucket for uploaded photography ──────────────────────────────────
-- Public read (needed by next/image); writes only via the service-role key.

insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do update set public = true;
