-- ARVORA PostgreSQL Schema for Supabase
-- Includes all 16 normalized tables, UUID keys, constraints, indexes, and RLS policies.
-- Run via Supabase CLI or SQL Editor when deploying with Supabase.

create extension if not exists "pgcrypto";

-- 1. profiles (linked to auth.users; never stores passwords)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null check (char_length(full_name) between 1 and 120),
  email text not null unique,
  age_range text not null check (age_range in ('13-15', '16-18', '19-22', '23+', 'prefer-not-to-say')),
  education_level text not null check (education_level in ('middle-school', 'high-school', 'undergraduate', 'graduate', 'self-learner', 'educator')),
  location text,
  bio text check (bio is null or char_length(bio) <= 600),
  role text not null default 'student' check (role in ('student', 'mentor', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. interests (14 discovery categories)
create table if not exists public.interests (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  cluster text not null,
  short_description text not null,
  skills text[] not null default '{}',
  careers text[] not null default '{}',
  project_ideas text[] not null default '{}',
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. user_interests
create table if not exists public.user_interests (
  user_id uuid not null references public.profiles(id) on delete cascade,
  interest_id uuid not null references public.interests(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, interest_id)
);

-- 4. discovery_responses
create table if not exists public.discovery_responses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  activities text[] not null default '{}',
  subjects text[] not null default '{}',
  work_style text not null check (work_style in ('creating', 'building', 'researching', 'performing', 'solving')),
  desired_skills text[] not null default '{}',
  work_environment text not null check (work_environment in ('studio', 'lab', 'outdoors', 'software', 'community')),
  recommended_interest_slugs text[] not null default '{}',
  recommended_path_slugs text[] not null default '{}',
  completed_at timestamptz not null default now()
);

-- 5. learning_paths
create table if not exists public.learning_paths (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  interest_id uuid references public.interests(id) on delete set null,
  title text not null,
  summary text not null,
  level text not null check (level in ('Beginner', 'Intermediate', 'Advanced')),
  duration_label text not null,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. learning_stages
create table if not exists public.learning_stages (
  id uuid primary key default gen_random_uuid(),
  path_id uuid not null references public.learning_paths(id) on delete cascade,
  stage_number integer not null,
  title text not null,
  description text not null,
  level text not null check (level in ('Beginner', 'Intermediate', 'Advanced')),
  project_idea text,
  unique (path_id, stage_number)
);

-- 7. lessons
create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  stage_id uuid not null references public.learning_stages(id) on delete cascade,
  lesson_order integer not null,
  title text not null,
  description text not null,
  resource_url text,
  resource_label text,
  unique (stage_id, lesson_order)
);

-- 8. user_enrollments
create table if not exists public.user_enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  path_id uuid not null references public.learning_paths(id) on delete cascade,
  enrolled_at timestamptz not null default now(),
  unique (user_id, path_id)
);

-- 9. lesson_progress
create table if not exists public.lesson_progress (
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  completed_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

-- 10. saved_resources
create table if not exists public.saved_resources (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  resource_key text not null,
  title text not null,
  category_slug text not null,
  url text not null,
  resource_type text not null,
  created_at timestamptz not null default now(),
  unique (user_id, resource_key)
);

-- 11. mentors (public fields exclude private contact details)
create table if not exists public.mentors (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles(id) on delete cascade,
  display_name text not null,
  role_title text not null,
  expertise text not null,
  categories text[] not null default '{}',
  experience text not null,
  guidance_areas text not null,
  availability text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  is_demo boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 12. mentorship_requests
create table if not exists public.mentorship_requests (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  mentor_id uuid not null references public.mentors(id) on delete cascade,
  topic text not null,
  message text not null,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'declined', 'cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 13. opportunities
create table if not exists public.opportunities (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  opportunity_type text not null check (opportunity_type in ('Scholarship', 'Internship', 'Course', 'Hackathon', 'Workshop', 'Competition', 'Mentorship', 'Event')),
  category_slug text not null,
  eligibility text not null,
  provider text not null,
  application_link text,
  deadline text,
  verification_status text not null default 'Pending Review' check (verification_status in ('Verified', 'Demonstration Placeholder', 'Pending Review')),
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 14. events
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  date_label text not null,
  format text not null check (format in ('Online', 'In Person', 'Hybrid')),
  category_slug text not null,
  is_demo boolean not null default false,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 15. user_saved_opportunities
create table if not exists public.user_saved_opportunities (
  user_id uuid not null references public.profiles(id) on delete cascade,
  opportunity_id uuid not null references public.opportunities(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, opportunity_id)
);

-- 16. platform_settings
create table if not exists public.platform_settings (
  id text primary key default 'homepage',
  hero_headline text not null,
  hero_subtext text not null,
  impact_students_label text not null,
  impact_mentors_label text not null,
  impact_paths_label text not null,
  impact_opportunities_label text not null,
  impact_disclaimer text not null,
  updated_at timestamptz not null default now()
);

-- Indexes
create index if not exists idx_user_interests_user on public.user_interests(user_id);
create index if not exists idx_discovery_user on public.discovery_responses(user_id);
create index if not exists idx_enrollments_user on public.user_enrollments(user_id);
create index if not exists idx_mentors_status on public.mentors(status);
create index if not exists idx_mentorship_student on public.mentorship_requests(student_id);
create index if not exists idx_mentorship_mentor on public.mentorship_requests(mentor_id);
create index if not exists idx_opportunities_published on public.opportunities(published, opportunity_type);
create index if not exists idx_events_published on public.events(published);

-- Row Level Security Helper
create or replace function public.is_admin()
returns boolean language sql security definer stable as $$
  select exists (
    select 1 from public.profiles where id = auth.uid() and role = 'admin'
  );
$$;

-- Enable RLS on all 16 tables
alter table public.profiles enable row level security;
alter table public.interests enable row level security;
alter table public.user_interests enable row level security;
alter table public.discovery_responses enable row level security;
alter table public.learning_paths enable row level security;
alter table public.learning_stages enable row level security;
alter table public.lessons enable row level security;
alter table public.user_enrollments enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.saved_resources enable row level security;
alter table public.mentors enable row level security;
alter table public.mentorship_requests enable row level security;
alter table public.opportunities enable row level security;
alter table public.events enable row level security;
alter table public.user_saved_opportunities enable row level security;
alter table public.platform_settings enable row level security;

-- Profiles: own read/update (cannot self-promote role), admin full
create policy "profiles_select_own_or_admin" on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy "profiles_insert_self" on public.profiles for insert with check (id = auth.uid() and role = 'student');
create policy "profiles_update_own" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid() and role = (select role from public.profiles where id = auth.uid()));
create policy "profiles_admin_all" on public.profiles for all using (public.is_admin()) with check (public.is_admin());

-- Public catalog tables: read published, admin write
create policy "interests_public_read" on public.interests for select using (published = true or public.is_admin());
create policy "interests_admin_write" on public.interests for all using (public.is_admin()) with check (public.is_admin());
create policy "paths_public_read" on public.learning_paths for select using (published = true or public.is_admin());
create policy "paths_admin_write" on public.learning_paths for all using (public.is_admin()) with check (public.is_admin());
create policy "stages_public_read" on public.learning_stages for select using (true);
create policy "stages_admin_write" on public.learning_stages for all using (public.is_admin()) with check (public.is_admin());
create policy "lessons_public_read" on public.lessons for select using (true);
create policy "lessons_admin_write" on public.lessons for all using (public.is_admin()) with check (public.is_admin());
create policy "opportunities_public_read" on public.opportunities for select using (published = true or public.is_admin());
create policy "opportunities_admin_write" on public.opportunities for all using (public.is_admin()) with check (public.is_admin());
create policy "events_public_read" on public.events for select using (published = true or public.is_admin());
create policy "events_admin_write" on public.events for all using (public.is_admin()) with check (public.is_admin());
create policy "settings_public_read" on public.platform_settings for select using (true);
create policy "settings_admin_write" on public.platform_settings for all using (public.is_admin()) with check (public.is_admin());

-- Private student tables
create policy "user_interests_owner" on public.user_interests for all using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid() or public.is_admin());
create policy "discovery_owner" on public.discovery_responses for all using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid() or public.is_admin());
create policy "enrollments_owner" on public.user_enrollments for all using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid() or public.is_admin());
create policy "lesson_progress_owner" on public.lesson_progress for all using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid() or public.is_admin());
create policy "saved_resources_owner" on public.saved_resources for all using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid() or public.is_admin());
create policy "saved_opportunities_owner" on public.user_saved_opportunities for all using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid() or public.is_admin());

-- Mentors & mentorship requests
create policy "mentors_public_approved" on public.mentors for select using (status = 'approved' or user_id = auth.uid() or public.is_admin());
create policy "mentors_apply_pending" on public.mentors for insert with check (user_id = auth.uid() and status = 'pending' and is_demo = false);
create policy "mentors_admin_manage" on public.mentors for all using (public.is_admin()) with check (public.is_admin());
create policy "requests_participants_select" on public.mentorship_requests for select using (student_id = auth.uid() or exists (select 1 from public.mentors m where m.id = mentor_id and m.user_id = auth.uid()) or public.is_admin());
create policy "requests_student_insert" on public.mentorship_requests for insert with check (student_id = auth.uid() and status = 'pending');
create policy "requests_student_cancel" on public.mentorship_requests for update using (student_id = auth.uid() and status = 'pending') with check (student_id = auth.uid() and status = 'cancelled');
create policy "requests_admin_manage" on public.mentorship_requests for all using (public.is_admin()) with check (public.is_admin());
