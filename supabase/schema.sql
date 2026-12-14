-- TrottiNav shared database (Supabase / Postgres)
-- Run once in a new Supabase project (SQL editor or migration).

-- Profiles -------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null check (username ~ '^[a-z0-9_.]{3,20}$'),
  display_name text not null default '' check (char_length(display_name) <= 40),
  bio text not null default '' check (char_length(bio) <= 160),
  scooter text not null default '' check (char_length(scooter) <= 40),
  avatar_url text,
  wallpaper_url text,
  wallpaper_color text not null default '#1A73E8',
  accent text not null default '#1A73E8',
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
create policy "profiles are public" on public.profiles for select using (true);
create policy "insert own profile" on public.profiles for insert to authenticated with check (auth.uid() = id);
create policy "update own profile" on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

-- Create a profile automatically for every new account
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare u text := lower(coalesce(new.raw_user_meta_data->>'username', ''));
begin
  if u !~ '^[a-z0-9_.]{3,20}$' or exists (select 1 from public.profiles where username = u) then
    u := 'rider' || substr(replace(new.id::text, '-', ''), 1, 8);
  end if;
  insert into public.profiles (id, username, display_name) values (new.id, u, u)
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Follows / contacts -----------------------------------------------------
create table if not exists public.follows (
  follower uuid not null references public.profiles(id) on delete cascade,
  followee uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (follower, followee),
  check (follower <> followee)
);
alter table public.follows enable row level security;
create policy "follows are public" on public.follows for select using (true);
create policy "follow as myself" on public.follows for insert to authenticated with check (auth.uid() = follower);
create policy "unfollow as myself" on public.follows for delete to authenticated using (auth.uid() = follower);

-- Videos and likes ---------------------------------------------------------
create table if not exists public.videos (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  url text not null,
  caption text not null default '' check (char_length(caption) <= 300),
  created_at timestamptz not null default now()
);
create index if not exists videos_created_idx on public.videos (created_at desc);
alter table public.videos enable row level security;
create policy "videos are public" on public.videos for select using (true);
create policy "post own videos" on public.videos for insert to authenticated with check (auth.uid() = user_id);
create policy "delete own videos" on public.videos for delete to authenticated using (auth.uid() = user_id);

create table if not exists public.likes (
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  video_id bigint not null references public.videos(id) on delete cascade,
  primary key (user_id, video_id)
);
alter table public.likes enable row level security;
create policy "likes are public" on public.likes for select using (true);
create policy "like as myself" on public.likes for insert to authenticated with check (auth.uid() = user_id);
create policy "unlike as myself" on public.likes for delete to authenticated using (auth.uid() = user_id);

-- Direct messages ----------------------------------------------------------
create table if not exists public.messages (
  id bigint generated always as identity primary key,
  sender uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  recipient uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);
create index if not exists messages_pair_idx on public.messages (sender, recipient, id);
create index if not exists messages_recipient_idx on public.messages (recipient, id);
alter table public.messages enable row level security;
create policy "read my messages" on public.messages for select to authenticated using (auth.uid() = sender or auth.uid() = recipient);
create policy "send as myself" on public.messages for insert to authenticated with check (auth.uid() = sender);
alter publication supabase_realtime add table public.messages;

-- Ride-outs ----------------------------------------------------------------
create table if not exists public.rides (
  id bigint generated always as identity primary key,
  host uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 60),
  description text not null default '' check (char_length(description) <= 400),
  starts_at timestamptz not null,
  lat double precision not null,
  lon double precision not null,
  place text not null default '' check (char_length(place) <= 80),
  level text not null default 'chill' check (level in ('chill','normal','fast')),
  created_at timestamptz not null default now()
);
create index if not exists rides_start_idx on public.rides (starts_at);
alter table public.rides enable row level security;
create policy "rides are public" on public.rides for select using (true);
create policy "host creates" on public.rides for insert to authenticated with check (auth.uid() = host);
create policy "host edits" on public.rides for update to authenticated using (auth.uid() = host);
create policy "host cancels" on public.rides for delete to authenticated using (auth.uid() = host);

create table if not exists public.ride_members (
  ride_id bigint not null references public.rides(id) on delete cascade,
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  primary key (ride_id, user_id)
);
alter table public.ride_members enable row level security;
create policy "members are public" on public.ride_members for select using (true);
create policy "join as myself" on public.ride_members for insert to authenticated with check (auth.uid() = user_id);
create policy "leave as myself" on public.ride_members for delete to authenticated using (auth.uid() = user_id);

-- Road reports (police, traffic, roadworks, ...) ----------------------------
create table if not exists public.reports (
  id bigint generated always as identity primary key,
  user_id uuid default auth.uid() references public.profiles(id) on delete set null,
  type text not null check (type in ('police','jam','works','hazard','crash','closed')),
  lat double precision not null,
  lon double precision not null,
  confirms int not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists reports_updated_idx on public.reports (updated_at desc);
alter table public.reports enable row level security;
create policy "reports are public" on public.reports for select using (true);
create policy "riders report" on public.reports for insert to authenticated with check (auth.uid() = user_id);
create policy "riders confirm" on public.reports for update to authenticated using (true) with check (true);
create policy "riders clear" on public.reports for delete to authenticated using (true);

-- Photo and video storage ----------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit)
values ('media', 'media', true, 52428800)
on conflict (id) do nothing;
create policy "media is public" on storage.objects for select using (bucket_id = 'media');
create policy "upload to my folder" on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "delete my files" on storage.objects for delete to authenticated
  using (bucket_id = 'media' and owner = auth.uid());
