-- Dilmadam Cosmetology — database schema.
-- Run once in Supabase Dashboard → SQL Editor → New query → Run.
-- Safe to re-run: objects are created with "if not exists" / "or replace".

-- ───────────────────────── Admins ─────────────────────────
create table if not exists public.admins (
  email text primary key
);
alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admins
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

drop policy if exists "admins read self" on public.admins;
create policy "admins read self" on public.admins
  for select to authenticated using (public.is_admin());

-- ───────────────────────── Services / price list ─────────────────────────
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  category text not null,
  name_ru text not null,
  name_uz text not null,
  description_ru text,
  description_uz text,
  price_from integer not null check (price_from >= 0),
  price_to integer check (price_to is null or price_to >= price_from),
  duration_min integer check (duration_min is null or duration_min > 0),
  popular boolean not null default false,
  active boolean not null default true,
  sort integer not null default 100,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.services enable row level security;

drop policy if exists "services public read" on public.services;
create policy "services public read" on public.services
  for select to anon, authenticated using (active or public.is_admin());

drop policy if exists "services admin write" on public.services;
create policy "services admin write" on public.services
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ───────────────────────── Bookings ─────────────────────────
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 80),
  phone text not null check (phone ~ '^\+998\d{9}$'),
  service_id uuid references public.services(id) on delete set null,
  service_name text check (char_length(service_name) <= 160),
  booking_date date not null,
  booking_time text not null check (booking_time ~ '^\d{2}:\d{2}$'),
  comment text check (char_length(comment) <= 1000),
  lang text not null default 'ru' check (lang in ('ru', 'uz')),
  status text not null default 'new' check (status in ('new', 'confirmed', 'done', 'cancelled', 'no_show')),
  admin_note text check (char_length(admin_note) <= 1000),
  source text not null default 'website'
);
create index if not exists bookings_date_idx on public.bookings (booking_date, booking_time);
create index if not exists bookings_status_idx on public.bookings (status);
alter table public.bookings enable row level security;

-- Visitors can only create a fresh booking for today or later; they can never read bookings.
drop policy if exists "bookings public insert" on public.bookings;
create policy "bookings public insert" on public.bookings
  for insert to anon, authenticated
  with check (
    status = 'new'
    and admin_note is null
    and booking_date >= (now() at time zone 'Asia/Tashkent')::date
    and booking_date <= (now() at time zone 'Asia/Tashkent')::date + 90
  );

drop policy if exists "bookings admin read" on public.bookings;
create policy "bookings admin read" on public.bookings
  for select to authenticated using (public.is_admin());

drop policy if exists "bookings admin update" on public.bookings;
create policy "bookings admin update" on public.bookings
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "bookings admin delete" on public.bookings;
create policy "bookings admin delete" on public.bookings
  for delete to authenticated using (public.is_admin());

-- Busy time slots for a date — no personal data, safe for the public booking form.
create or replace function public.busy_slots(d date)
returns setof text
language sql
stable
security definer
set search_path = public
as $$
  select booking_time from public.bookings
  where booking_date = d and status in ('new', 'confirmed');
$$;
grant execute on function public.busy_slots(date) to anon, authenticated;

-- Reject a second active booking for the same slot.
create unique index if not exists bookings_slot_unique
  on public.bookings (booking_date, booking_time)
  where status in ('new', 'confirmed');

-- updated_at bookkeeping
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;
drop trigger if exists bookings_touch on public.bookings;
create trigger bookings_touch before update on public.bookings
  for each row execute function public.touch_updated_at();
drop trigger if exists services_touch on public.services;
create trigger services_touch before update on public.services
  for each row execute function public.touch_updated_at();

-- Live updates in the admin panel
do $$
begin
  alter publication supabase_realtime add table public.bookings;
exception when duplicate_object then null;
end $$;

-- ───────────────────────── Admin access ─────────────────────────
-- 1) Authentication → Users → Add user → Create new user (email + password, "Auto Confirm User").
-- 2) Put that email below and run this line:
-- insert into public.admins (email) values ('admin@example.com') on conflict do nothing;
