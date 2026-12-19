-- Run once in Supabase > SQL Editor (after setup.sql and update.sql)
alter table settings add column if not exists available_text text, add column if not exists booking_url text, add column if not exists timezone text;
create table if not exists stats(id bigint generated always as identity primary key, label text, value int default 0, suffix text, sort int default 0);
create table if not exists testimonials(id bigint generated always as identity primary key, name text, role text, text text, rating int default 5, photo_url text, sort int default 0);
create table if not exists faq(id bigint generated always as identity primary key, question text, answer text, sort int default 0);
do $$ declare t text; begin
 foreach t in array array['stats','testimonials','faq'] loop
  execute format('alter table %I enable row level security',t);
  execute format('drop policy if exists "admin all" on %I',t);
  execute format('create policy "admin all" on %I for all to authenticated using(true) with check(true)',t);
  execute format('drop policy if exists "public read" on %I',t);
  execute format('create policy "public read" on %I for select to anon using(true)',t);
 end loop;
end $$;
grant select on stats, testimonials, faq to anon;
grant select, insert, update, delete on stats, testimonials, faq to authenticated;
grant usage, select on all sequences in schema public to anon, authenticated;
