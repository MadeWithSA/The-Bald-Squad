-- Группа лысых: схема Supabase. Выполните целиком в SQL Editor.
-- 1) ЗАМЕНИТЕ email админа на свой (тот же, что создадите в Authentication → Users)
create or replace function public.is_admin() returns boolean language sql stable as $$
  select coalesce(auth.jwt()->>'email','') = 'admin@gruppa-lysyh.uz' $$;

do $$ declare t text; begin
 foreach t in array array['styles','barbers','reviews','promos','bookings','msgs'] loop
  execute format('create table if not exists public.%I (id text primary key, data jsonb not null, created_at timestamptz default now())',t);
  execute format('alter table public.%I enable row level security',t);
  execute format('drop policy if exists "admin all" on public.%I',t);
  execute format('create policy "admin all" on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())',t);
 end loop;
 -- публично читаются: причёски, мастера, отзывы, промокоды
 foreach t in array array['styles','barbers','reviews','promos'] loop
  execute format('drop policy if exists "public read" on public.%I',t);
  execute format('create policy "public read" on public.%I for select to anon, authenticated using (true)',t);
 end loop;
 -- публично можно только добавлять: записи, сообщения, отзывы
 foreach t in array array['bookings','msgs','reviews'] loop
  execute format('drop policy if exists "public insert" on public.%I',t);
  execute format('create policy "public insert" on public.%I for insert to anon, authenticated with check (true)',t);
 end loop;
end $$;

-- защита от двойной записи на одно время к одному мастеру
create unique index if not exists bookings_slot on public.bookings ((data->>'barber'),(data->>'date'),(data->>'time')) where data->>'status' <> 'cancel';

-- занятые слоты без личных данных клиентов
create or replace function public.booked_slots() returns table(barber text, "date" text, "time" text)
language sql security definer set search_path=public as $$
  select data->>'barber', data->>'date', data->>'time' from public.bookings where data->>'status' <> 'cancel' $$;
grant execute on function public.booked_slots() to anon, authenticated;

alter publication supabase_realtime add table public.bookings, public.msgs, public.reviews, public.styles, public.barbers, public.promos;

insert into public.promos(id,data) values ('LYSYE10','{"id":"LYSYE10","pct":10}') on conflict do nothing;
insert into public.reviews(id,data) values
 ('1','{"id":1,"name":"Азиз","rate":5,"text":"Сыну сделали отличный фейд, спасибо!"}'),
 ('2','{"id":2,"name":"Dilshod","rate":5,"text":"Zo‘r joy, ustalar tajribali."}'),
 ('3','{"id":3,"name":"Alex","rate":4,"text":"Great atmosphere and a clean cut."}') on conflict do nothing;
