-- Sachin — The Series · Supabase CMS schema
-- Run this in Supabase dashboard → SQL Editor → New query → Run.
-- Then edit content in Table Editor → portfolio_content (no code change needed).

create table if not exists public.portfolio_content (
  key text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.portfolio_content enable row level security;

-- Public read (portfolio visitors), writes only for authenticated (you in dashboard / admin).
drop policy if exists "public read" on public.portfolio_content;
create policy "public read"
  on public.portfolio_content for select
  to anon, authenticated
  using (true);

drop policy if exists "auth write" on public.portfolio_content;
create policy "auth write"
  on public.portfolio_content for all
  to authenticated
  using (true)
  with check (true);

-- Auto-update timestamp
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists trg_touch_updated_at on public.portfolio_content;
create trigger trg_touch_updated_at
  before update on public.portfolio_content
  for each row execute function public.touch_updated_at();
