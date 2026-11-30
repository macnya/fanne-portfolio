-- ============================================================
-- Run this once in Supabase: SQL Editor -> New query -> paste all -> Run.
-- Safe to run again: it skips anything that already exists.
-- ============================================================

-- 1. Who is allowed to edit the website -------------------------
create table if not exists admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table admins enable row level security;

create or replace function is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (select 1 from admins where user_id = auth.uid());
$$;

-- 2. Website content (one row, id = 'main') ---------------------
create table if not exists site_content (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz default now()
);
alter table site_content enable row level security;

drop policy if exists "Anyone can read site content" on site_content;
create policy "Anyone can read site content"
  on site_content for select using (true);

drop policy if exists "Admins can add site content" on site_content;
create policy "Admins can add site content"
  on site_content for insert to authenticated with check (is_admin());

drop policy if exists "Admins can change site content" on site_content;
create policy "Admins can change site content"
  on site_content for update to authenticated using (is_admin()) with check (is_admin());

-- 3. Contact-form messages --------------------------------------
create table if not exists messages (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200),
  topic text,
  message text not null check (char_length(message) between 1 and 5000),
  created_at timestamptz default now()
);
alter table messages enable row level security;

drop policy if exists "Visitors can send a message" on messages;
create policy "Visitors can send a message"
  on messages for insert to anon, authenticated with check (true);

drop policy if exists "Admins can read messages" on messages;
create policy "Admins can read messages"
  on messages for select to authenticated using (is_admin());

drop policy if exists "Admins can delete messages" on messages;
create policy "Admins can delete messages"
  on messages for delete to authenticated using (is_admin());

-- Table access for the website's API roles. Newer Supabase projects do not grant this
-- automatically, and without it you get "permission denied for table ...".
-- The policies above still decide which rows each person can see or change.
grant select on site_content to anon, authenticated;
grant insert, update on site_content to authenticated;
grant insert on messages to anon, authenticated;
grant select, delete on messages to authenticated;
grant execute on function is_admin() to anon, authenticated;

-- 4. Image storage ----------------------------------------------
insert into storage.buckets (id, name, public)
values ('site-images', 'site-images', true)
on conflict (id) do nothing;

drop policy if exists "Admins can upload images" on storage.objects;
create policy "Admins can upload images"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'site-images' and is_admin());

drop policy if exists "Admins can replace images" on storage.objects;
create policy "Admins can replace images"
  on storage.objects for update to authenticated
  using (bucket_id = 'site-images' and is_admin());

drop policy if exists "Admins can delete images" on storage.objects;
create policy "Admins can delete images"
  on storage.objects for delete to authenticated
  using (bucket_id = 'site-images' and is_admin());

-- ============================================================
-- 5. MAKE YOURSELF THE ADMIN (run after creating your user)
--    Supabase -> Authentication -> Users -> Add user -> Create new user
--    (your email + a strong password, tick "Auto Confirm User").
--    Then change the email below and run just this line:
--
-- insert into admins (user_id) select id from auth.users where email = 'fannemwambi@gmail.com' on conflict do nothing;
-- ============================================================
