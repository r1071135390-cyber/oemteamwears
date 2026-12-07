-- Run this in the Supabase SQL editor (Dashboard → SQL → New query).
-- Access happens only with the service-role key; RLS is enabled with no
-- public policies so anonymous visitors cannot read or write.

create table if not exists public.inquiries (
  id uuid primary key,
  ref text not null unique,
  contact jsonb not null,
  items jsonb not null,
  status text not null default 'pending',
  quote jsonb,
  stripe_session_id text,
  created_at timestamptz not null default now(),
  quoted_at timestamptz,
  paid_at timestamptz
);

create index if not exists inquiries_created_at_idx
  on public.inquiries (created_at desc);

alter table public.inquiries enable row level security;

-- No policies: the anon key cannot access the table at all.
-- All reads/writes use SUPABASE_SERVICE_ROLE_KEY (bypasses RLS).
