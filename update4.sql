-- Run once in Supabase > SQL Editor (after the previous SQL files)
create table if not exists certificates(id bigint generated always as identity primary key, title text, issuer text, year text, image_url text, link text, sort int default 0);
create table if not exists posts(id bigint generated always as identity primary key, title text, excerpt text, content text, cover_url text, published text, sort int default 0);
create table if not exists events(id bigint generated always as identity primary key, type text, label text, device text, referrer text, created_at timestamptz default now());
do $$ declare t text; begin
 foreach t in array array['certificates','posts','events'] loop
  execute format('alter table %I enable row level security',t);
  execute format('drop policy if exists "admin all" on %I',t);
  execute format('create policy "admin all" on %I for all to authenticated using(true) with check(true)',t);
  if t<>'events' then
   execute format('drop policy if exists "public read" on %I',t);
   execute format('create policy "public read" on %I for select to anon using(true)',t);
   execute format('grant select on %I to anon',t);
  end if;
  execute format('grant select, insert, update, delete on %I to authenticated',t);
 end loop;
end $$;
grant usage, select on all sequences in schema public to anon, authenticated;
create or replace function track_event(p_type text, p_label text default null, p_device text default null, p_ref text default null) returns void language sql security definer set search_path=public as $$
 insert into events(type,label,device,referrer) values(left(p_type,40),left(p_label,120),left(p_device,20),left(p_ref,200)) $$;
grant execute on function track_event(text,text,text,text) to anon, authenticated;
