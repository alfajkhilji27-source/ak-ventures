-- AK Ventures optional AK ID XP / streak / referral setup
-- Run once in Supabase Dashboard > SQL Editor (free tier).
-- The website already works with localStorage before this is run.
-- Never expose the service-role secret key in frontend code.

alter table public.profiles
  add column if not exists xp integer not null default 0 check (xp >= 0),
  add column if not exists streak integer not null default 0 check (streak >= 0),
  add column if not exists last_checkin date,
  add column if not exists referred_by text,
  add column if not exists referral_count integer not null default 0 check (referral_count >= 0);

-- Existing profile policies should already let each signed-in member
-- read/update only their own row. These grants allow the Data API roles
-- to use those policies; they do not bypass Row Level Security.
grant select, insert, update on public.profiles to authenticated;

-- Public leaderboard exposes only display-safe fields: no email, no user id.
create or replace view public.leaderboard as
select
  ak_id,
  name,
  xp,
  streak,
  referral_count
from public.profiles
where ak_id is not null
order by xp desc, streak desc, created_at asc;

grant select on public.leaderboard to anon, authenticated;

comment on view public.leaderboard is
  'AK Ventures public XP leaderboard: AK ID, display name, XP, streak and referral count only.';
