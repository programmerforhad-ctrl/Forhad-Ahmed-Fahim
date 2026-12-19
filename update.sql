-- Run once in Supabase > SQL Editor (after setup.sql)
alter table skills add column if not exists level text, add column if not exists cv_url text;
alter table projects add column if not exists skill_id bigint references skills(id) on delete set null;
alter table settings add column if not exists works_at text, add column if not exists studied_at text, add column if not exists lives_in text, add column if not exists from_place text;
create table if not exists experience(id bigint generated always as identity primary key, role text, company text, period text, details text, sort int default 0);
create table if not exists languages(id bigint generated always as identity primary key, name text, level text, percent int default 80, sort int default 0);
do $$ declare t text; begin
 foreach t in array array['experience','languages'] loop
  execute format('alter table %I enable row level security',t);
  execute format('drop policy if exists "admin all" on %I',t);
  execute format('create policy "admin all" on %I for all to authenticated using(true) with check(true)',t);
  execute format('drop policy if exists "public read" on %I',t);
  execute format('create policy "public read" on %I for select to anon using(true)',t);
 end loop;
end $$;
grant select on experience, languages to anon;
grant select, insert, update, delete on experience, languages to authenticated;
grant usage, select on all sequences in schema public to anon, authenticated;
update skills set level='Expert' where level is null;
insert into languages(name,level,percent,sort) select * from (values ('English','Fluent',85,1),('Bangla','Native',100,2)) v where not exists(select 1 from languages);
insert into experience(role,company,period,details,sort) select * from (values ('Your job title','Company name','2023 - Present','Describe what you do here. Edit this from the Admin Panel.',1)) v where not exists(select 1 from experience);
