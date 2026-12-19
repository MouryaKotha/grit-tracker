-- ============================================================================
-- GRIT Phase 1: core schema, row level security and domain functions
-- ============================================================================
-- Conventions
--   * Every user-owned table has owner_id/user_id referencing auth.users and
--     RLS policies that restrict access to auth.uid().
--   * Built-in library rows (exercises, template routines, template plans) have
--     owner_id IS NULL. They are readable by any signed-in user and writable by
--     nobody through the API (only migrations insert them).
--   * Vocabulary checks mirror src/lib/domain.ts. Keep them in sync.
-- ============================================================================

-- ---------------------------------------------------------------------------
-- Vocabulary helpers (immutable so they can be used in CHECK constraints)
-- ---------------------------------------------------------------------------
create or replace function public.grit_muscles() returns text[]
language sql immutable parallel safe set search_path = '' as $$
  select array['chest','lats','upper_back','traps','lower_back','front_delts','side_delts',
    'rear_delts','biceps','triceps','forearms','abs','obliques','quads','hamstrings','glutes',
    'adductors','calves']::text[]
$$;

create or replace function public.grit_muscle_regions() returns text[]
language sql immutable parallel safe set search_path = '' as $$
  select array['chest','back','shoulders','arms','core','legs']::text[]
$$;

create or replace function public.grit_equipment() returns text[]
language sql immutable parallel safe set search_path = '' as $$
  select array['bodyweight','dumbbell','barbell','cable','machine','kettlebell','band']::text[]
$$;

create or replace function public.grit_available_equipment() returns text[]
language sql immutable parallel safe set search_path = '' as $$
  select array['full_gym','dumbbell','barbell','cable','machine','kettlebell','band','bench','pullup_bar']::text[]
$$;

create or replace function public.set_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Profiles (one per auth user, created by trigger)
-- ---------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text check (display_name is null or char_length(display_name) between 1 and 60),
  age smallint check (age between 13 and 100),
  height_cm numeric(5,1) check (height_cm between 100 and 250),
  weight_kg numeric(5,1) check (weight_kg between 30 and 350),
  fitness_goal text check (fitness_goal in
    ('build_muscle','get_stronger','lose_fat','general_fitness','athletic_performance','endurance')),
  experience_level text check (experience_level in ('beginner','intermediate','advanced')),
  training_days_per_week smallint check (training_days_per_week between 1 and 7),
  session_duration_minutes smallint check (session_duration_minutes between 15 and 180),
  equipment text[] not null default '{}' check (equipment <@ public.grit_available_equipment()),
  training_style text check (training_style in
    ('strength','hypertrophy','powerbuilding','functional','calisthenics','mixed')),
  target_muscles text[] not null default '{}' check (target_muscles <@ public.grit_muscle_regions()),
  activity_level text check (activity_level in
    ('sedentary','lightly_active','moderately_active','very_active','extremely_active')),
  limitations text check (limitations is null or char_length(limitations) <= 1000),
  onboarding_completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
comment on table public.profiles is 'Training profile and onboarding answers. One row per auth user.';

create trigger profiles_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- User preferences
-- ---------------------------------------------------------------------------
create table public.user_preferences (
  user_id uuid primary key references auth.users (id) on delete cascade,
  unit_system text not null default 'metric' check (unit_system in ('metric','imperial')),
  default_rest_seconds smallint not null default 90 check (default_rest_seconds between 0 and 900),
  week_starts_on smallint not null default 1 check (week_starts_on in (1, 7)),
  timezone text not null default 'UTC' check (char_length(timezone) between 1 and 64),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger user_preferences_updated_at before update on public.user_preferences
  for each row execute function public.set_updated_at();

-- Create profile and preferences rows for every new auth user.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  v_name text := nullif(trim(coalesce(
    new.raw_user_meta_data ->> 'display_name',
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'name', '')), '');
begin
  insert into public.profiles (id, display_name)
  values (new.id, left(v_name, 60))
  on conflict (id) do nothing;

  insert into public.user_preferences (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Exercises (built-in when owner_id is null, custom otherwise)
-- ---------------------------------------------------------------------------
create table public.exercises (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 100),
  owner_id uuid references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 2 and 80),
  description text check (description is null or char_length(description) <= 500),
  instructions text[] not null default '{}' check (cardinality(instructions) <= 12),
  tips text[] not null default '{}' check (cardinality(tips) <= 8),
  primary_muscles text[] not null check (
    cardinality(primary_muscles) between 1 and 4 and primary_muscles <@ public.grit_muscles()),
  secondary_muscles text[] not null default '{}' check (
    cardinality(secondary_muscles) <= 6 and secondary_muscles <@ public.grit_muscles()),
  equipment text not null check (equipment = any (public.grit_equipment())),
  difficulty text not null default 'beginner' check (difficulty in ('beginner','intermediate','advanced')),
  mechanic text not null check (mechanic in ('compound','isolation')),
  rep_range_min smallint not null default 8 check (rep_range_min between 1 and 100),
  rep_range_max smallint not null default 12 check (rep_range_max between 1 and 100),
  rest_seconds_min smallint not null default 60 check (rest_seconds_min between 0 and 900),
  rest_seconds_max smallint not null default 120 check (rest_seconds_max between 0 and 900),
  is_custom boolean generated always as (owner_id is not null) stored,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint exercises_rep_range check (rep_range_max >= rep_range_min),
  constraint exercises_rest_range check (rest_seconds_max >= rest_seconds_min)
);
comment on column public.exercises.owner_id is 'NULL for the built-in library, otherwise the user who created this custom exercise.';

create index exercises_owner_idx on public.exercises (owner_id);
create index exercises_primary_muscles_idx on public.exercises using gin (primary_muscles);
create index exercises_name_idx on public.exercises (lower(name));

create trigger exercises_updated_at before update on public.exercises
  for each row execute function public.set_updated_at();

create table public.favorite_exercises (
  user_id uuid not null references auth.users (id) on delete cascade,
  exercise_id uuid not null references public.exercises (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, exercise_id)
);
create index favorite_exercises_exercise_idx on public.favorite_exercises (exercise_id);

-- ---------------------------------------------------------------------------
-- Routines
-- ---------------------------------------------------------------------------
create table public.routines (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users (id) on delete cascade,
  template_key text unique,
  name text not null check (char_length(name) between 1 and 80),
  description text check (description is null or char_length(description) <= 500),
  source_routine_id uuid references public.routines (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint routines_template_xor_owner check ((owner_id is null) = (template_key is not null))
);
create index routines_owner_idx on public.routines (owner_id);

create trigger routines_updated_at before update on public.routines
  for each row execute function public.set_updated_at();

create table public.routine_exercises (
  id uuid primary key default gen_random_uuid(),
  routine_id uuid not null references public.routines (id) on delete cascade,
  exercise_id uuid not null references public.exercises (id) on delete cascade,
  position smallint not null check (position between 0 and 49),
  sets smallint not null default 3 check (sets between 1 and 20),
  rep_min smallint not null default 8 check (rep_min between 1 and 100),
  rep_max smallint not null default 12 check (rep_max between 1 and 100),
  rest_seconds smallint not null default 90 check (rest_seconds between 0 and 900),
  notes text check (notes is null or char_length(notes) <= 500),
  created_at timestamptz not null default now(),
  constraint routine_exercises_rep_range check (rep_max >= rep_min),
  constraint routine_exercises_position_unique unique (routine_id, position) deferrable initially deferred
);
create index routine_exercises_exercise_idx on public.routine_exercises (exercise_id);

-- ---------------------------------------------------------------------------
-- Training plans and their weekly schedule
-- ---------------------------------------------------------------------------
create table public.training_plans (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users (id) on delete cascade,
  slug text unique check (slug is null or slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null check (char_length(name) between 1 and 80),
  summary text check (summary is null or char_length(summary) <= 200),
  description text check (description is null or char_length(description) <= 1000),
  level text not null default 'beginner' check (level in ('beginner','intermediate','advanced')),
  goal text check (goal is null or goal in
    ('build_muscle','get_stronger','lose_fat','general_fitness','athletic_performance','endurance')),
  source_plan_id uuid references public.training_plans (id) on delete set null,
  is_active boolean not null default false,
  started_on date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint training_plans_template_xor_owner check ((owner_id is null) = (slug is not null)),
  constraint training_plans_template_not_active check (owner_id is not null or not is_active)
);
create index training_plans_owner_idx on public.training_plans (owner_id);
create unique index training_plans_one_active_per_owner on public.training_plans (owner_id) where is_active;

create trigger training_plans_updated_at before update on public.training_plans
  for each row execute function public.set_updated_at();

create table public.plan_days (
  id uuid primary key default gen_random_uuid(),
  plan_id uuid not null references public.training_plans (id) on delete cascade,
  weekday smallint not null check (weekday between 1 and 7),
  routine_id uuid not null references public.routines (id) on delete cascade,
  created_at timestamptz not null default now(),
  constraint plan_days_unique_weekday unique (plan_id, weekday)
);
comment on table public.plan_days is 'Weekly schedule. A weekday without a row is a rest day. weekday is ISO (1 = Monday).';
create index plan_days_routine_idx on public.plan_days (routine_id);

-- ---------------------------------------------------------------------------
-- Workout sessions, logged sets and bodyweight (feeds the dashboard)
-- ---------------------------------------------------------------------------
create table public.workout_sessions (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  routine_id uuid references public.routines (id) on delete set null,
  plan_id uuid references public.training_plans (id) on delete set null,
  name text not null check (char_length(name) between 1 and 80),
  notes text check (notes is null or char_length(notes) <= 1000),
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  constraint workout_sessions_time_order check (completed_at is null or completed_at >= started_at)
);
create index workout_sessions_owner_started_idx on public.workout_sessions (owner_id, started_at desc);
create unique index workout_sessions_one_active_per_owner on public.workout_sessions (owner_id)
  where completed_at is null;

create table public.workout_sets (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.workout_sessions (id) on delete cascade,
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  exercise_id uuid references public.exercises (id) on delete set null,
  exercise_name text not null check (char_length(exercise_name) between 1 and 80),
  exercise_position smallint not null check (exercise_position between 0 and 49),
  set_number smallint not null check (set_number between 1 and 30),
  target_rep_min smallint check (target_rep_min between 1 and 100),
  target_rep_max smallint check (target_rep_max between 1 and 100),
  rest_seconds smallint check (rest_seconds between 0 and 900),
  weight_kg numeric(6,2) check (weight_kg between 0 and 1000),
  reps smallint check (reps between 0 and 1000),
  completed boolean not null default false,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  constraint workout_sets_completed_has_reps check (not completed or reps is not null)
);
create index workout_sets_session_idx on public.workout_sets (session_id, exercise_position, set_number);
create index workout_sets_owner_exercise_idx on public.workout_sets (owner_id, exercise_id) where completed;

create table public.bodyweight_logs (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  logged_on date not null default current_date,
  weight_kg numeric(5,1) not null check (weight_kg between 30 and 350),
  created_at timestamptz not null default now(),
  constraint bodyweight_logs_one_per_day unique (owner_id, logged_on)
);

-- ============================================================================
-- Row level security
-- ============================================================================
alter table public.profiles enable row level security;
alter table public.user_preferences enable row level security;
alter table public.exercises enable row level security;
alter table public.favorite_exercises enable row level security;
alter table public.routines enable row level security;
alter table public.routine_exercises enable row level security;
alter table public.training_plans enable row level security;
alter table public.plan_days enable row level security;
alter table public.workout_sessions enable row level security;
alter table public.workout_sets enable row level security;
alter table public.bodyweight_logs enable row level security;

-- Profiles: read and update your own row. Insert happens via trigger.
create policy "profiles: select own" on public.profiles
  for select to authenticated using (id = (select auth.uid()));
create policy "profiles: update own" on public.profiles
  for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));

create policy "preferences: select own" on public.user_preferences
  for select to authenticated using (user_id = (select auth.uid()));
create policy "preferences: update own" on public.user_preferences
  for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- Exercises: built-ins are readable by everyone signed in, custom only by owner.
create policy "exercises: select library or own" on public.exercises
  for select to authenticated using (owner_id is null or owner_id = (select auth.uid()));
create policy "exercises: insert own custom" on public.exercises
  for insert to authenticated with check (owner_id = (select auth.uid()));
create policy "exercises: update own custom" on public.exercises
  for update to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy "exercises: delete own custom" on public.exercises
  for delete to authenticated using (owner_id = (select auth.uid()));

create policy "favorites: select own" on public.favorite_exercises
  for select to authenticated using (user_id = (select auth.uid()));
create policy "favorites: insert own visible exercise" on public.favorite_exercises
  for insert to authenticated with check (
    user_id = (select auth.uid())
    and exists (select 1 from public.exercises e where e.id = exercise_id
      and (e.owner_id is null or e.owner_id = (select auth.uid()))));
create policy "favorites: delete own" on public.favorite_exercises
  for delete to authenticated using (user_id = (select auth.uid()));

-- Routines: templates readable, own rows fully managed.
create policy "routines: select templates or own" on public.routines
  for select to authenticated using (owner_id is null or owner_id = (select auth.uid()));
create policy "routines: insert own" on public.routines
  for insert to authenticated with check (owner_id = (select auth.uid()));
create policy "routines: update own" on public.routines
  for update to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy "routines: delete own" on public.routines
  for delete to authenticated using (owner_id = (select auth.uid()));

create or replace function public.owns_routine(p_routine_id uuid) returns boolean
language sql stable security invoker set search_path = '' as $$
  select exists (select 1 from public.routines r where r.id = p_routine_id and r.owner_id = (select auth.uid()))
$$;

create or replace function public.can_use_exercise(p_exercise_id uuid) returns boolean
language sql stable security invoker set search_path = '' as $$
  select exists (select 1 from public.exercises e where e.id = p_exercise_id
    and (e.owner_id is null or e.owner_id = (select auth.uid())))
$$;

create policy "routine_exercises: select via visible routine" on public.routine_exercises
  for select to authenticated using (exists (
    select 1 from public.routines r where r.id = routine_id
      and (r.owner_id is null or r.owner_id = (select auth.uid()))));
create policy "routine_exercises: insert into own routine" on public.routine_exercises
  for insert to authenticated with check (public.owns_routine(routine_id) and public.can_use_exercise(exercise_id));
create policy "routine_exercises: update in own routine" on public.routine_exercises
  for update to authenticated using (public.owns_routine(routine_id))
  with check (public.owns_routine(routine_id) and public.can_use_exercise(exercise_id));
create policy "routine_exercises: delete from own routine" on public.routine_exercises
  for delete to authenticated using (public.owns_routine(routine_id));

-- Plans
create policy "plans: select templates or own" on public.training_plans
  for select to authenticated using (owner_id is null or owner_id = (select auth.uid()));
create policy "plans: insert own" on public.training_plans
  for insert to authenticated with check (owner_id = (select auth.uid()));
create policy "plans: update own" on public.training_plans
  for update to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy "plans: delete own" on public.training_plans
  for delete to authenticated using (owner_id = (select auth.uid()));

create or replace function public.owns_plan(p_plan_id uuid) returns boolean
language sql stable security invoker set search_path = '' as $$
  select exists (select 1 from public.training_plans p where p.id = p_plan_id and p.owner_id = (select auth.uid()))
$$;

create policy "plan_days: select via visible plan" on public.plan_days
  for select to authenticated using (exists (
    select 1 from public.training_plans p where p.id = plan_id
      and (p.owner_id is null or p.owner_id = (select auth.uid()))));
create policy "plan_days: insert into own plan" on public.plan_days
  for insert to authenticated with check (public.owns_plan(plan_id) and public.owns_routine(routine_id));
create policy "plan_days: update in own plan" on public.plan_days
  for update to authenticated using (public.owns_plan(plan_id))
  with check (public.owns_plan(plan_id) and public.owns_routine(routine_id));
create policy "plan_days: delete from own plan" on public.plan_days
  for delete to authenticated using (public.owns_plan(plan_id));

-- Workouts and bodyweight: strictly owner only.
create policy "sessions: select own" on public.workout_sessions
  for select to authenticated using (owner_id = (select auth.uid()));
create policy "sessions: insert own" on public.workout_sessions
  for insert to authenticated with check (
    owner_id = (select auth.uid())
    and (routine_id is null or exists (select 1 from public.routines r where r.id = routine_id
      and (r.owner_id is null or r.owner_id = (select auth.uid()))))
    and (plan_id is null or public.owns_plan(plan_id)));
create policy "sessions: update own" on public.workout_sessions
  for update to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy "sessions: delete own" on public.workout_sessions
  for delete to authenticated using (owner_id = (select auth.uid()));

create policy "sets: select own" on public.workout_sets
  for select to authenticated using (owner_id = (select auth.uid()));
create policy "sets: insert own" on public.workout_sets
  for insert to authenticated with check (
    owner_id = (select auth.uid())
    and exists (select 1 from public.workout_sessions s where s.id = session_id and s.owner_id = (select auth.uid()))
    and (exercise_id is null or public.can_use_exercise(exercise_id)));
create policy "sets: update own" on public.workout_sets
  for update to authenticated using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()) and (exercise_id is null or public.can_use_exercise(exercise_id)));
create policy "sets: delete own" on public.workout_sets
  for delete to authenticated using (owner_id = (select auth.uid()));

create policy "bodyweight: select own" on public.bodyweight_logs
  for select to authenticated using (owner_id = (select auth.uid()));
create policy "bodyweight: insert own" on public.bodyweight_logs
  for insert to authenticated with check (owner_id = (select auth.uid()));
create policy "bodyweight: update own" on public.bodyweight_logs
  for update to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy "bodyweight: delete own" on public.bodyweight_logs
  for delete to authenticated using (owner_id = (select auth.uid()));

-- Anonymous visitors get nothing from these tables.
revoke all on all tables in schema public from anon;

-- ============================================================================
-- Domain functions (SECURITY INVOKER: RLS still applies to every statement)
-- ============================================================================

create or replace function public.require_user() returns uuid
language plpgsql stable security invoker set search_path = '' as $$
declare v_uid uuid := auth.uid();
begin
  if v_uid is null then
    raise exception 'Not authenticated' using errcode = '28000';
  end if;
  return v_uid;
end;
$$;

-- Create or update a routine and replace its exercise list atomically.
-- p_exercises: [{exercise_id, sets, rep_min, rep_max, rest_seconds, notes}], order = position.
create or replace function public.save_routine(
  p_routine_id uuid,
  p_name text,
  p_description text,
  p_exercises jsonb
) returns uuid
language plpgsql security invoker set search_path = '' as $$
declare
  v_uid uuid := public.require_user();
  v_id uuid;
begin
  if jsonb_typeof(coalesce(p_exercises, '[]'::jsonb)) <> 'array' then
    raise exception 'exercises must be an array' using errcode = '22023';
  end if;
  if jsonb_array_length(coalesce(p_exercises, '[]'::jsonb)) > 50 then
    raise exception 'A routine can hold at most 50 exercises' using errcode = '22023';
  end if;

  if p_routine_id is null then
    insert into public.routines (owner_id, name, description)
    values (v_uid, trim(p_name), nullif(trim(coalesce(p_description, '')), ''))
    returning id into v_id;
  else
    update public.routines
       set name = trim(p_name), description = nullif(trim(coalesce(p_description, '')), '')
     where id = p_routine_id and owner_id = v_uid
    returning id into v_id;
    if v_id is null then
      raise exception 'Routine not found' using errcode = 'P0002';
    end if;
    delete from public.routine_exercises where routine_id = v_id;
  end if;

  insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
  select v_id,
         (e.value ->> 'exercise_id')::uuid,
         (e.ordinality - 1)::smallint,
         coalesce((e.value ->> 'sets')::smallint, 3),
         coalesce((e.value ->> 'rep_min')::smallint, 8),
         coalesce((e.value ->> 'rep_max')::smallint, 12),
         coalesce((e.value ->> 'rest_seconds')::smallint, 90),
         nullif(trim(coalesce(e.value ->> 'notes', '')), '')
    from jsonb_array_elements(coalesce(p_exercises, '[]'::jsonb)) with ordinality as e(value, ordinality);

  return v_id;
end;
$$;

-- Copy a template or an owned routine into the caller's library.
create or replace function public.duplicate_routine(p_routine_id uuid, p_name text default null)
returns uuid
language plpgsql security invoker set search_path = '' as $$
declare
  v_uid uuid := public.require_user();
  v_src public.routines%rowtype;
  v_id uuid;
begin
  select * into v_src from public.routines where id = p_routine_id;
  if not found then
    raise exception 'Routine not found' using errcode = 'P0002';
  end if;

  insert into public.routines (owner_id, name, description, source_routine_id)
  values (v_uid,
          left(coalesce(nullif(trim(p_name), ''),
            case when v_src.owner_id is null then v_src.name else v_src.name || ' (copy)' end), 80),
          v_src.description, v_src.id)
  returning id into v_id;

  insert into public.routine_exercises (routine_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes)
  select v_id, exercise_id, position, sets, rep_min, rep_max, rest_seconds, notes
    from public.routine_exercises where routine_id = v_src.id;

  return v_id;
end;
$$;

-- Make one of the caller's plans active (and every other plan inactive).
create or replace function public.set_active_plan(p_plan_id uuid) returns void
language plpgsql security invoker set search_path = '' as $$
declare v_uid uuid := public.require_user();
begin
  if p_plan_id is not null and not public.owns_plan(p_plan_id) then
    raise exception 'Plan not found' using errcode = 'P0002';
  end if;
  update public.training_plans set is_active = false where owner_id = v_uid and is_active and id is distinct from p_plan_id;
  if p_plan_id is not null then
    update public.training_plans
       set is_active = true, started_on = coalesce(started_on, current_date)
     where id = p_plan_id and owner_id = v_uid;
  end if;
end;
$$;

-- Deep copy a template plan (plan, schedule, routines, routine exercises) into
-- the caller's account. Returns the new plan id.
create or replace function public.adopt_training_plan(p_template_id uuid, p_activate boolean default true)
returns uuid
language plpgsql security invoker set search_path = '' as $$
declare
  v_uid uuid := public.require_user();
  v_tpl public.training_plans%rowtype;
  v_plan_id uuid;
  r record;
  v_new_routine uuid;
begin
  select * into v_tpl from public.training_plans where id = p_template_id and owner_id is null;
  if not found then
    raise exception 'Template plan not found' using errcode = 'P0002';
  end if;

  insert into public.training_plans (owner_id, name, summary, description, level, goal, source_plan_id)
  values (v_uid, v_tpl.name, v_tpl.summary, v_tpl.description, v_tpl.level, v_tpl.goal, v_tpl.id)
  returning id into v_plan_id;

  -- Copy each distinct routine once, then point every scheduled day at the copy.
  for r in select distinct routine_id from public.plan_days where plan_id = v_tpl.id loop
    v_new_routine := public.duplicate_routine(r.routine_id);
    insert into public.plan_days (plan_id, weekday, routine_id)
    select v_plan_id, weekday, v_new_routine from public.plan_days
     where plan_id = v_tpl.id and routine_id = r.routine_id;
  end loop;

  if p_activate then
    perform public.set_active_plan(v_plan_id);
  end if;

  return v_plan_id;
end;
$$;

-- Duplicate one of the caller's plans including its routines.
create or replace function public.duplicate_plan(p_plan_id uuid) returns uuid
language plpgsql security invoker set search_path = '' as $$
declare
  v_uid uuid := public.require_user();
  v_src public.training_plans%rowtype;
  v_plan_id uuid;
  r record;
  v_new_routine uuid;
begin
  select * into v_src from public.training_plans where id = p_plan_id and owner_id = v_uid;
  if not found then
    raise exception 'Plan not found' using errcode = 'P0002';
  end if;
  insert into public.training_plans (owner_id, name, summary, description, level, goal, source_plan_id)
  values (v_uid, left(v_src.name || ' (copy)', 80), v_src.summary, v_src.description, v_src.level, v_src.goal, v_src.id)
  returning id into v_plan_id;
  for r in select distinct routine_id from public.plan_days where plan_id = v_src.id loop
    v_new_routine := public.duplicate_routine(r.routine_id);
    insert into public.plan_days (plan_id, weekday, routine_id)
    select v_plan_id, weekday, v_new_routine from public.plan_days where plan_id = v_src.id and routine_id = r.routine_id;
  end loop;
  return v_plan_id;
end;
$$;

-- Start a workout. Returns the active session if one already exists, so the
-- client can offer to resume it instead.
create or replace function public.start_workout(p_routine_id uuid default null, p_plan_id uuid default null)
returns uuid
language plpgsql security invoker set search_path = '' as $$
declare
  v_uid uuid := public.require_user();
  v_session uuid;
  v_name text := 'Quick workout';
begin
  select id into v_session from public.workout_sessions where owner_id = v_uid and completed_at is null;
  if found then
    return v_session;
  end if;

  if p_routine_id is not null then
    select name into v_name from public.routines
     where id = p_routine_id and (owner_id is null or owner_id = v_uid);
    if not found then
      raise exception 'Routine not found' using errcode = 'P0002';
    end if;
  end if;

  insert into public.workout_sessions (owner_id, routine_id, plan_id, name)
  values (v_uid, p_routine_id, p_plan_id, v_name)
  returning id into v_session;

  if p_routine_id is not null then
    insert into public.workout_sets (session_id, owner_id, exercise_id, exercise_name, exercise_position,
      set_number, target_rep_min, target_rep_max, rest_seconds)
    select v_session, v_uid, re.exercise_id, e.name, re.position, s.n, re.rep_min, re.rep_max, re.rest_seconds
      from public.routine_exercises re
      join public.exercises e on e.id = re.exercise_id
      cross join lateral generate_series(1, re.sets) as s(n)
     where re.routine_id = p_routine_id;
  end if;

  return v_session;
end;
$$;

-- Finish a workout: drop sets that were never completed and stamp the end time.
create or replace function public.finish_workout(p_session_id uuid) returns void
language plpgsql security invoker set search_path = '' as $$
declare v_uid uuid := public.require_user();
begin
  update public.workout_sessions set completed_at = now()
   where id = p_session_id and owner_id = v_uid and completed_at is null;
  if not found then
    raise exception 'Active workout not found' using errcode = 'P0002';
  end if;
  delete from public.workout_sets where session_id = p_session_id and not completed;
end;
$$;

-- Weekly training summary for the dashboard, bucketed in the user's timezone.
create or replace function public.weekly_training_summary(p_weeks integer default 8, p_tz text default 'UTC')
returns table (week_start date, workouts integer, sets integer, volume_kg numeric)
language sql stable security invoker set search_path = '' as $$
  with weeks as (
    select (date_trunc('week', (now() at time zone p_tz)) - make_interval(weeks => g))::date as week_start
      from generate_series(0, greatest(least(p_weeks, 52), 1) - 1) as g
  ),
  sess as (
    select s.id, date_trunc('week', s.started_at at time zone p_tz)::date as week_start
      from public.workout_sessions s
     where s.owner_id = (select auth.uid()) and s.completed_at is not null
  ),
  agg as (
    select sess.week_start,
           count(distinct sess.id)::integer as workouts,
           count(ws.id) filter (where ws.completed)::integer as sets,
           coalesce(sum(ws.weight_kg * ws.reps) filter (where ws.completed), 0)::numeric as volume_kg
      from sess left join public.workout_sets ws on ws.session_id = sess.id
     group by sess.week_start
  )
  select w.week_start, coalesce(a.workouts, 0), coalesce(a.sets, 0), coalesce(a.volume_kg, 0)
    from weeks w left join agg a using (week_start)
   order by w.week_start
$$;

-- Personal records: heaviest completed set and best estimated 1RM (Epley) per exercise.
create or replace function public.personal_records(p_limit integer default 8)
returns table (
  exercise_id uuid,
  exercise_name text,
  best_weight_kg numeric,
  best_weight_reps integer,
  best_e1rm_kg numeric,
  achieved_at timestamptz
)
language sql stable security invoker set search_path = '' as $$
  with sets as (
    select ws.exercise_id, ws.exercise_name, ws.weight_kg, ws.reps, ws.completed_at,
           ws.weight_kg * (1 + ws.reps / 30.0) as e1rm
      from public.workout_sets ws
     where ws.owner_id = (select auth.uid()) and ws.completed and ws.weight_kg > 0 and ws.reps between 1 and 30
       and ws.exercise_id is not null
  ),
  ranked as (
    select *, row_number() over (partition by exercise_id order by weight_kg desc, reps desc, completed_at) as rn_w,
              max(e1rm) over (partition by exercise_id) as best_e1rm
      from sets
  )
  select exercise_id, exercise_name, weight_kg, reps::integer, round(best_e1rm, 1), completed_at
    from ranked where rn_w = 1
   order by best_e1rm desc
   limit greatest(least(p_limit, 50), 1)
$$;

revoke execute on all functions in schema public from public, anon;
grant execute on function
  public.save_routine(uuid, text, text, jsonb),
  public.duplicate_routine(uuid, text),
  public.set_active_plan(uuid),
  public.adopt_training_plan(uuid, boolean),
  public.duplicate_plan(uuid),
  public.start_workout(uuid, uuid),
  public.finish_workout(uuid),
  public.weekly_training_summary(integer, text),
  public.personal_records(integer),
  public.owns_routine(uuid),
  public.owns_plan(uuid),
  public.can_use_exercise(uuid),
  public.require_user(),
  public.grit_muscles(),
  public.grit_muscle_regions(),
  public.grit_equipment(),
  public.grit_available_equipment()
to authenticated;
