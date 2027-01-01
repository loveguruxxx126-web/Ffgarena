-- Starter schema for BATTLE GRENA.
-- Review and configure Supabase Auth + RLS policies before production use.
create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  player_name text not null,
  mobile text not null,
  upi_id text,
  free_fire_uid text,
  ign text,
  team_name text,
  tournament_name text not null,
  entry_fee text not null,
  transaction_id text,
  payment_screenshot_path text,
  status text not null default 'Pending'
    check (status in ('Pending','Approved','Rejected','Refunded')),
  created_at timestamptz not null default now()
);

alter table public.registrations enable row level security;

-- Intentionally no public write/read policies are added here.
-- Configure authenticated player and admin policies before enabling live registration.
