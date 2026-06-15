-- ─────────────────────────────────────────────────────────────────────────
-- Mentoria Hub — схема Supabase (для апгрейда с localStorage на реальную БД)
-- Выполнить в Supabase SQL Editor. Затем заполнить таблицы сидами из src/lib/seed.ts
-- ─────────────────────────────────────────────────────────────────────────

create table if not exists profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  name text not null,
  grade int not null check (grade between 8 and 11),
  interests text[] not null default '{}',
  goal text,
  hero_id text not null,
  xp int not null default 0,
  created_at timestamptz default now()
);

create table if not exists opportunities (
  id text primary key,
  title text not null,
  organizer text,
  category text not null,
  direction text not null,
  format text not null,
  deadline date not null,
  grades int[] not null default '{}',
  description text,
  requirements text[] default '{}',
  apply_url text,
  created_at timestamptz default now()
);

create table if not exists courses (
  id text primary key,
  title text not null,
  description text,
  direction text not null,
  level text not null,
  emoji text,
  tags text[] default '{}',
  created_at timestamptz default now()
);

create table if not exists lessons (
  id text primary key,
  course_id text references courses(id) on delete cascade,
  "order" int not null,
  title text not null,
  duration text,
  video_url text,
  content text,
  materials jsonb default '[]',
  quiz jsonb default '[]',
  xp int not null default 50
);

create table if not exists enrollments (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id) on delete cascade,
  course_id text references courses(id) on delete cascade,
  completed_lesson_ids text[] not null default '{}',
  started_at timestamptz default now(),
  unique (profile_id, course_id)
);

create table if not exists saved_items (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id) on delete cascade,
  opportunity_id text references opportunities(id) on delete cascade,
  applied boolean not null default false,
  unique (profile_id, opportunity_id)
);

-- RLS (упрощённо: пользователь видит/меняет свои записи; контент читают все)
alter table profiles enable row level security;
alter table enrollments enable row level security;
alter table saved_items enable row level security;

create policy "own profile"     on profiles    for all using (auth.uid() = user_id);
create policy "own enrollments" on enrollments for all using (
  profile_id in (select id from profiles where user_id = auth.uid())
);
create policy "own saved"       on saved_items for all using (
  profile_id in (select id from profiles where user_id = auth.uid())
);
