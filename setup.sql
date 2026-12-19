-- ONE-TIME SETUP: Supabase > SQL Editor > New query > paste all > Run
create table if not exists settings(id int primary key default 1, name text, title text, tagline text, bio text, email text, logo_url text, profile_url text, hero_video_url text, hero_image_url text, accent text default '#5b8cff');
create table if not exists social_links(id bigint generated always as identity primary key, platform text, url text, sort int default 0);
create table if not exists skills(id bigint generated always as identity primary key, title text, summary text, details text, cover_url text, sort int default 0);
create table if not exists education(id bigint generated always as identity primary key, institute text, degree text, period text, details text, image_url text, sort int default 0);
create table if not exists projects(id bigint generated always as identity primary key, title text, description text, link text, cover_url text, sort int default 0);
create table if not exists messages(id bigint generated always as identity primary key, name text, email text, message text, created_at timestamptz default now());
alter table settings add column if not exists title_en text, add column if not exists tagline_en text, add column if not exists bio_en text, add column if not exists roles text, add column if not exists roles_en text, add column if not exists whatsapp text, add column if not exists phone text, add column if not exists cv_url text;
alter table skills add column if not exists title_en text, add column if not exists summary_en text, add column if not exists details_en text;
alter table projects add column if not exists title_en text, add column if not exists description_en text;
alter table education add column if not exists institute_en text, add column if not exists degree_en text, add column if not exists details_en text;

do $$ declare t text; begin
 foreach t in array array['settings','social_links','skills','education','projects','messages'] loop
  execute format('alter table %I enable row level security',t);
  execute format('drop policy if exists "admin all" on %I',t);
  execute format('create policy "admin all" on %I for all to authenticated using(true) with check(true)',t);
  if t<>'messages' then
   execute format('drop policy if exists "public read" on %I',t);
   execute format('create policy "public read" on %I for select to anon using(true)',t);
  end if;
 end loop;
end $$;
drop policy if exists "public send" on messages;
create policy "public send" on messages for insert to anon with check(true);

-- Buckets (public) + storage policies
insert into storage.buckets(id,name,public) values ('Logo','Logo',true),('Skills 01','Skills 01',true),('Skills 02','Skills 02',true),('Skills 03','Skills 03',true),('Education','Education',true),('Project 01','Project 01',true),('Project 02','Project 02',true),('Project 03','Project 03',true),('Website Info','Website Info',true),('Social Media','Social Media',true),('Profile','Profile',true)
on conflict (id) do update set public=true;
drop policy if exists "files read" on storage.objects;
drop policy if exists "files admin" on storage.objects;
create policy "files read" on storage.objects for select using(true);
create policy "files admin" on storage.objects for all to authenticated using(true) with check(true);

-- Sample content so the site is not empty (edit or delete from Admin Panel)
insert into settings(id,name,title,tagline,bio,title_en,tagline_en,bio_en,roles,roles_en,accent) values(1,'Forhad Ahmed Fahim','ডিজিটাল মার্কেটার ও ক্রিয়েটর','আপনার ব্যবসাকে অনলাইনে সামনে আনার কাজ করি।','এখানে আপনার পরিচিতি লিখুন।','Digital Marketer & Creator','I help brands grow online with strategy, ads and design.','Write your introduction here from the Admin Panel.','ডিজিটাল মার্কেটার | ফেসবুক অ্যাডস | ওয়েব ডিজাইন','Digital Marketer | Facebook Ads Expert | Web Designer','#5b8cff') on conflict (id) do nothing;
update settings set title_en=coalesce(title_en,'Digital Marketer & Creator'),tagline_en=coalesce(tagline_en,'I help brands grow online with strategy, ads and design.'),bio_en=coalesce(bio_en,'Write your introduction here from the Admin Panel.'),roles_en=coalesce(roles_en,'Digital Marketer | Facebook Ads Expert | Web Designer'),roles=coalesce(roles,'ডিজিটাল মার্কেটার | ফেসবুক অ্যাডস | ওয়েব ডিজাইন') where id=1;
insert into skills(title,title_en,summary,summary_en,details,details_en,sort) select * from (values
('ডিজিটাল মার্কেটিং','Digital Marketing','অনলাইনে ব্র্যান্ড গ্রো করার পূর্ণ স্ট্র্যাটেজি','Full online growth strategy for your brand','এখানে সার্ভিসের বিস্তারিত থাকবে।','Service details go here. Edit them in the Admin Panel.',1),
('ফেসবুক অ্যাডস','Facebook Ads','টার্গেটেড অ্যাড ক্যাম্পেইন ও রিপোর্টিং','Targeted ad campaigns with clear reporting','এখানে সার্ভিসের বিস্তারিত থাকবে।','Service details go here. Edit them in the Admin Panel.',2),
('ওয়েব ডিজাইন','Web Design','আধুনিক ও দ্রুত ওয়েবসাইট','Modern, fast and professional websites','এখানে সার্ভিসের বিস্তারিত থাকবে।','Service details go here. Edit them in the Admin Panel.',3)
) v(a,b,c,d,e,f,g) where not exists(select 1 from skills);
