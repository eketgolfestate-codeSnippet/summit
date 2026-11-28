-- Run once in Supabase SQL Editor (after supabase-setup.sql)

alter table public.reservations add column if not exists ticket_sent_at timestamptz;

-- Auto seat numbers: ES-0001, ES-0002, ...
create sequence if not exists public.seat_seq start 1;

create or replace function public.assign_seat()
returns trigger language plpgsql as $$
begin
  if new.status = 'approved' and new.seat_number is null then
    new.seat_number := 'ES-' || lpad(nextval('public.seat_seq')::text, 4, '0');
  end if;
  return new;
end $$;

drop trigger if exists trg_assign_seat on public.reservations;
create trigger trg_assign_seat
before update on public.reservations
for each row execute function public.assign_seat();
