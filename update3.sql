-- Run once in Supabase > SQL Editor (after the previous SQL files)
alter table projects add column if not exists problem text, add column if not exists solution text, add column if not exists result text;
create table if not exists packages(id bigint generated always as identity primary key, name text, price text, badge text, features text, sort int default 0);
create table if not exists steps(id bigint generated always as identity primary key, title text, text text, sort int default 0);
create table if not exists tools(id bigint generated always as identity primary key, name text, slug text, sort int default 0);
create table if not exists chat_messages(id bigint generated always as identity primary key, session_id text not null, sender text not null, body text not null, name text, created_at timestamptz default now());
do $$ declare t text; begin
 foreach t in array array['packages','steps','tools','chat_messages'] loop
  execute format('alter table %I enable row level security',t);
  execute format('drop policy if exists "admin all" on %I',t);
  execute format('create policy "admin all" on %I for all to authenticated using(true) with check(true)',t);
  if t<>'chat_messages' then
   execute format('drop policy if exists "public read" on %I',t);
   execute format('create policy "public read" on %I for select to anon using(true)',t);
   execute format('grant select on %I to anon',t);
  end if;
  execute format('grant select, insert, update, delete on %I to authenticated',t);
 end loop;
end $$;
grant usage, select on all sequences in schema public to anon, authenticated;
-- Live chat: visitors can only send/read THEIR OWN conversation (random session id)
create or replace function send_chat(p_session text, p_body text, p_name text default null) returns void language sql security definer set search_path=public as $$
 insert into chat_messages(session_id,sender,body,name) select p_session,'visitor',left(p_body,2000),left(p_name,80) where length(p_session)>=16 and length(trim(p_body))>0 $$;
create or replace function get_chat(p_session text) returns setof chat_messages language sql security definer set search_path=public as $$
 select * from chat_messages where session_id=p_session and length(p_session)>=16 order by id $$;
grant execute on function send_chat(text,text,text), get_chat(text) to anon, authenticated;
