-- Pre-registration waitlist table for RankLoop landing page
create table if not exists public.pre_registrations (
  id bigint generated always as identity primary key,
  email text not null,
  plan text,
  billing_cycle text,
  source text not null default 'hero',
  created_at timestamptz not null default now(),
  constraint pre_registrations_email_format_check check (
    email = lower(btrim(email))
    and char_length(email) between 3 and 320
    and email ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$'
  ),
  constraint pre_registrations_plan_check check (
    plan is null or plan in ('Starter', 'Pro', 'Agency', 'Agency Plus')
  ),
  constraint pre_registrations_billing_cycle_check check (
    billing_cycle is null or billing_cycle in ('monthly', 'yearly')
  ),
  constraint pre_registrations_source_check check (
    source in ('hero', 'pricing', 'cta')
  ),
  constraint pre_registrations_email_key unique (email)
);

create index if not exists pre_registrations_created_at_idx
  on public.pre_registrations (created_at desc);

alter table public.pre_registrations enable row level security;

-- Strictly append-only from public clients: allow inserts only, never public reads/updates/deletes.
revoke all on table public.pre_registrations from public, anon, authenticated;
grant insert on table public.pre_registrations to anon, authenticated;

drop policy if exists "pre_registrations_public_insert" on public.pre_registrations;
create policy "pre_registrations_public_insert"
  on public.pre_registrations
  for insert
  to anon, authenticated
  with check (
    email = lower(btrim(email))
    and char_length(email) between 3 and 320
    and email ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$'
    and source in ('hero', 'pricing', 'cta')
    and (plan is null or plan in ('Starter', 'Pro', 'Agency', 'Agency Plus'))
    and (billing_cycle is null or billing_cycle in ('monthly', 'yearly'))
  );
