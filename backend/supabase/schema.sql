-- ============================================================================
-- OpenBot Vault — Supabase schema (Auth + Postgres + Storage + RLS)
-- Run this in: Supabase Dashboard → SQL Editor → New query → paste → Run
-- Safe to re-run (uses create if not exists / drop policy if exists).
-- ============================================================================

create extension if not exists pgcrypto;

-- ---------- PROFILES --------------------------------------------------------
create table if not exists public.profiles (
  id           uuid primary key references auth.users(id) on delete cascade,
  username     text unique,
  display_name text,
  avatar_url   text,
  bio          text check (char_length(bio) <= 400),
  role         text not null default 'user' check (role in ('user','moderator','admin')),
  created_at   timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, username, display_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'user_name',
             regexp_replace(split_part(new.email,'@',1), '[^a-zA-Z0-9_]', '_', 'g')),
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name',
             split_part(new.email,'@',1)),
    new.raw_user_meta_data->>'avatar_url'
  )
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- UPLOADED COMMUNITY BOTS ----------------------------------------
create table if not exists public.bots (
  id              uuid primary key default gen_random_uuid(),
  owner_id        uuid not null references public.profiles(id) on delete cascade,
  title           text not null check (char_length(title) between 2 and 120),
  description     text check (char_length(description) <= 2000),
  xml_path        text not null,                 -- storage object key in bucket 'bots'
  xml_hash        text not null,                 -- sha-1 of normalised XML
  family          text,
  symbol          text,
  grade           text check (grade in ('A','B','C','D')),
  status          text not null default 'pending' check (status in ('pending','approved','rejected')),
  rejection_reason text,
  report          jsonb not null default '{}'::jsonb,
  downloads       int  not null default 0,
  reviewed_by     uuid references public.profiles(id),
  reviewed_at     timestamptz,
  created_at      timestamptz not null default now()
);
create index if not exists bots_status_created_idx on public.bots(status, created_at desc);
create index if not exists bots_hash_idx on public.bots(xml_hash);

-- ---------- SOCIAL: POSTS / COMMENTS / LIKES / FOLLOWS ----------------------
create table if not exists public.posts (
  id          uuid primary key default gen_random_uuid(),
  author_id   uuid not null references public.profiles(id) on delete cascade,
  body        text not null check (char_length(body) between 1 and 2000),
  media_paths text[] not null default '{}',
  post_type   text not null default 'text' check (post_type in ('text','bot','thread')),
  bot_id      uuid references public.bots(id) on delete set null,
  created_at  timestamptz not null default now()
);
create index if not exists posts_created_idx on public.posts(created_at desc);

create table if not exists public.comments (
  id         uuid primary key default gen_random_uuid(),
  post_id    uuid not null references public.posts(id) on delete cascade,
  author_id  uuid not null references public.profiles(id) on delete cascade,
  body       text not null check (char_length(body) between 1 and 1000),
  created_at timestamptz not null default now()
);
create index if not exists comments_post_idx on public.comments(post_id, created_at);

create table if not exists public.likes (
  post_id    uuid not null references public.posts(id) on delete cascade,
  user_id    uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

create table if not exists public.follows (
  follower_id  uuid not null references public.profiles(id) on delete cascade,
  following_id uuid not null references public.profiles(id) on delete cascade,
  created_at   timestamptz not null default now(),
  primary key (follower_id, following_id),
  check (follower_id <> following_id)
);

create table if not exists public.reports (
  id          uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references public.profiles(id) on delete cascade,
  target_type text not null check (target_type in ('bot','post','comment','user')),
  target_id   uuid not null,
  reason      text not null check (char_length(reason) between 3 and 500),
  status      text not null default 'open' check (status in ('open','resolved','dismissed')),
  created_at  timestamptz not null default now()
);

create table if not exists public.notifications (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references public.profiles(id) on delete cascade,
  type       text not null,
  payload    jsonb not null default '{}'::jsonb,
  is_read    boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------- COUNTER HELPERS -------------------------------------------------
create or replace function public.increment_bot_downloads(bot uuid)
returns void language sql security definer as $$
  update public.bots set downloads = downloads + 1 where id = bot;
$$;

-- ---------- RLS -------------------------------------------------------------
alter table public.profiles  enable row level security;
alter table public.bots      enable row level security;
alter table public.posts     enable row level security;
alter table public.comments  enable row level security;
alter table public.likes     enable row level security;
alter table public.follows   enable row level security;
alter table public.reports   enable row level security;
alter table public.notifications enable row level security;

create or replace function public.is_moderator()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles
                 where id = auth.uid() and role in ('moderator','admin'));
$$;

-- profiles
drop policy if exists profiles_read on public.profiles;
create policy profiles_read on public.profiles for select using (true);
drop policy if exists profiles_update_self on public.profiles;
create policy profiles_update_self on public.profiles for update
  using (id = auth.uid()) with check (id = auth.uid() and role = (select role from public.profiles where id = auth.uid()));

-- bots: approved are public; owners/mods see everything
drop policy if exists bots_read on public.bots;
create policy bots_read on public.bots for select
  using (status = 'approved' or owner_id = auth.uid() or public.is_moderator());
drop policy if exists bots_insert on public.bots;
create policy bots_insert on public.bots for insert
  with check (owner_id = auth.uid() and status = 'pending');
drop policy if exists bots_update on public.bots;
create policy bots_update on public.bots for update
  using (owner_id = auth.uid() or public.is_moderator())
  with check (
    (owner_id = auth.uid() and status in ('pending','rejected'))
    or public.is_moderator()
  );
drop policy if exists bots_delete on public.bots;
create policy bots_delete on public.bots for delete
  using (owner_id = auth.uid() or public.is_moderator());

-- posts / comments
drop policy if exists posts_read on public.posts;
create policy posts_read on public.posts for select using (true);
drop policy if exists posts_write on public.posts;
create policy posts_write on public.posts for insert with check (author_id = auth.uid());
drop policy if exists posts_delete on public.posts;
create policy posts_delete on public.posts for delete using (author_id = auth.uid() or public.is_moderator());

drop policy if exists comments_read on public.comments;
create policy comments_read on public.comments for select using (true);
drop policy if exists comments_write on public.comments;
create policy comments_write on public.comments for insert with check (author_id = auth.uid());
drop policy if exists comments_delete on public.comments;
create policy comments_delete on public.comments for delete using (author_id = auth.uid() or public.is_moderator());

-- likes
drop policy if exists likes_read on public.likes;
create policy likes_read on public.likes for select using (true);
drop policy if exists likes_write on public.likes;
create policy likes_write on public.likes for insert with check (user_id = auth.uid());
drop policy if exists likes_delete on public.likes;
create policy likes_delete on public.likes for delete using (user_id = auth.uid());

-- follows
drop policy if exists follows_read on public.follows;
create policy follows_read on public.follows for select using (true);
drop policy if exists follows_write on public.follows;
create policy follows_write on public.follows for insert with check (follower_id = auth.uid());
drop policy if exists follows_delete on public.follows;
create policy follows_delete on public.follows for delete using (follower_id = auth.uid());

-- reports: reporter sees own; mods see all
drop policy if exists reports_insert on public.reports;
create policy reports_insert on public.reports for insert with check (reporter_id = auth.uid());
drop policy if exists reports_read on public.reports;
create policy reports_read on public.reports for select
  using (reporter_id = auth.uid() or public.is_moderator());

-- notifications
drop policy if exists notif_read on public.notifications;
create policy notif_read on public.notifications for select using (user_id = auth.uid());
drop policy if exists notif_update on public.notifications;
create policy notif_update on public.notifications for update using (user_id = auth.uid());

-- ---------- STORAGE --------------------------------------------------------
-- Private bucket for uploaded bot XML. Downloads go through the
-- bot-download edge function (approval + ownership checks + signed URL).
insert into storage.buckets (id, name, public)
values ('bots','bots', false)
on conflict (id) do update set public = false;

insert into storage.buckets (id, name, public)
values ('posts-media','posts-media', true)
on conflict (id) do update set public = true;

-- bots bucket: only authenticated users may upload into their own uid/ prefix
drop policy if exists bots_storage_insert on storage.objects;
create policy bots_storage_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'bots' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists bots_storage_read on storage.objects;
create policy bots_storage_read on storage.objects for select to authenticated
  using (bucket_id = 'bots' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_moderator()));

-- posts-media: public read, owners upload to their prefix
drop policy if exists media_storage_read on storage.objects;
create policy media_storage_read on storage.objects for select using (bucket_id = 'posts-media');
drop policy if exists media_storage_insert on storage.objects;
create policy media_storage_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'posts-media' and (storage.foldername(name))[1] = auth.uid()::text);

-- ============================================================================
-- After running: Auth → Providers → enable Email + GitHub/Google (optional).
-- Deploy functions: supabase functions deploy validate-bot bot-download
-- ============================================================================
