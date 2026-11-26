-- 002 — laser hair removal services and demo bookings for the admin panel.
-- Run after schema.sql. Safe to re-run.
-- Demo rows (source = 'demo') never block real time slots; remove them in /admin → «Удалить демо-записи».

-- Only real bookings block time slots
drop index if exists public.bookings_slot_unique;
create unique index bookings_slot_unique on public.bookings (booking_date, booking_time)
  where status in ('new', 'confirmed') and source <> 'demo';

create or replace function public.busy_slots(d date)
returns setof text
language sql
stable
security definer
set search_path = public
as $$
  select booking_time from public.bookings
  where booking_date = d and status in ('new', 'confirmed') and source <> 'demo';
$$;

-- Visitors can only create website bookings
drop policy if exists "bookings public insert" on public.bookings;
create policy "bookings public insert" on public.bookings
  for insert to anon, authenticated
  with check (
    status = 'new'
    and admin_note is null
    and source = 'website'
    and booking_date >= (now() at time zone 'Asia/Tashkent')::date
    and booking_date <= (now() at time zone 'Asia/Tashkent')::date + 90
  );

-- Laser hair removal (shown in her Instagram reels). Placeholder prices — confirm with the cosmetologist.
insert into public.services (category, name_ru, name_uz, price_from, duration_min, popular, sort)
select category, name_ru, name_uz, price_from, duration_min, popular, sort from (values
  ('laser', 'Лазерная эпиляция: подмышки', 'Lazer epilyatsiya: qo''ltiq osti', 150000, 15, false, 135),
  ('laser', 'Лазерная эпиляция: руки полностью', 'Lazer epilyatsiya: qo''llar to''liq', 400000, 40, true, 136),
  ('laser', 'Лазерная эпиляция: голени', 'Lazer epilyatsiya: boldir', 350000, 40, false, 137),
  ('laser', 'Лазерная эпиляция: лицо', 'Lazer epilyatsiya: yuz', 200000, 20, false, 138)
) v(category, name_ru, name_uz, price_from, duration_min, popular, sort)
where not exists (select 1 from public.services where category = 'laser');

-- Demo bookings around today (fictional people, fake numbers)
with d as (select (now() at time zone 'Asia/Tashkent')::date as today)
insert into public.bookings (name, phone, service_name, booking_date, booking_time, comment, lang, status, admin_note, source, created_at)
select v.name, v.phone, v.service, d.today + v.dd, v.tm, v.cm, v.lang, v.status, v.note, 'demo', now() - make_interval(hours => v.ago)
from d, (values
  ('Малика Юсупова', '+998901110101', 'Комбинированная чистка лица', -6, '10:00', null, 'ru', 'done', null, 160),
  ('Нигора Каримова', '+998901110102', 'Процедура против пигментации', -5, '14:00', 'Курс, вторая процедура', 'ru', 'done', 'Следующая через 3 недели', 140),
  ('Dilnoza Rashidova', '+998901110103', 'PRX-T33 (безынъекционная биоревитализация)', -3, '11:00', null, 'uz', 'done', null, 90),
  ('Камила Ахмедова', '+998901110104', 'Лазерная эпиляция: руки полностью', -2, '16:00', null, 'ru', 'no_show', 'Не дозвонились', 70),
  ('Шахноза Турсунова', '+998901110105', 'Удаление перманента ремувером (1 зона)', -1, '12:00', null, 'ru', 'cancelled', 'Перенесла на следующую неделю', 50),
  ('Гулнора Исмоилова', '+998901110106', 'Консультация', 0, '11:00', 'Хочу подобрать уход для сухой кожи', 'ru', 'confirmed', null, 30),
  ('Madina Xolmatova', '+998901110107', 'Ультразвуковая чистка', 0, '15:00', null, 'uz', 'new', null, 2),
  ('Севара Назарова', '+998901110108', 'Лазерная эпиляция: подмышки', 1, '10:00', null, 'ru', 'confirmed', null, 20),
  ('Феруза Алимова', '+998901110109', 'Миндальный пилинг', 1, '17:00', 'Можно ли делать пилинг при лактации?', 'ru', 'new', null, 5),
  ('Zarina Qodirova', '+998901110110', 'Буккальный массаж', 2, '13:00', null, 'uz', 'new', null, 1),
  ('Лола Махмудова', '+998901110111', 'Удаление перманента ремувером (1 зона)', 3, '12:00', 'Брови, старый татуаж', 'ru', 'confirmed', 'Взять фото «до»', 26),
  ('Ойша Хасанова', '+998901110112', 'Комбинированная чистка лица', 5, '09:00', null, 'ru', 'new', null, 3)
) v(name, phone, service, dd, tm, cm, lang, status, note, ago)
where not exists (select 1 from public.bookings where source = 'demo');
