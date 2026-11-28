-- Run this in Supabase: SQL Editor > New query > Run

create table if not exists public.reservations (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  title text not null,
  age int not null,
  email text not null unique,
  phone text not null,
  organization text not null,
  position text not null,
  address text not null,
  message text,
  status text not null default 'pending',   -- pending | approved | rejected
  seat_number text,                          -- you fill this when approving
  created_at timestamptz not null default now()
);

create table if not exists public.sponsors (
  id uuid primary key default gen_random_uuid(),
  company text not null,
  contact_person text not null,
  email text not null,
  phone text not null,
  package text,
  message text,
  created_at timestamptz not null default now()
);

create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text,
  rating int check (rating between 1 and 5),
  message text not null,
  created_at timestamptz not null default now()
);

-- Security: visitors can only INSERT. Only you (logged into the dashboard) can read.
alter table public.reservations enable row level security;
alter table public.sponsors enable row level security;
alter table public.feedback enable row level security;

create policy "public can reserve" on public.reservations for insert to anon with check (true);
create policy "public can sponsor" on public.sponsors for insert to anon with check (true);
create policy "public can send feedback" on public.feedback for insert to anon with check (true);
