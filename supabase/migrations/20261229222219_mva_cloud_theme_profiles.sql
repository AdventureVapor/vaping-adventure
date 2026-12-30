-- Non-sensitive, account-specific UI preferences, separate from encrypted diary data.
create table public.mva_theme_profiles (
 user_id uuid primary key references auth.users(id) on delete cascade,
 config jsonb not null check (jsonb_typeof(config)='object' and octet_length(config::text)<=2048),
 theme text not null check(theme in ('classic','forest','ocean','sunset','midnight','sakura','graphite','lavender','desert','aurora')),
 revision bigint not null default 1 check(revision>=1 and revision<=9007199254740991)
);
alter table public.mva_theme_profiles enable row level security;
revoke all on public.mva_theme_profiles from public, anon, authenticated;
grant select,insert,update on public.mva_theme_profiles to authenticated;
create policy theme_profile_select on public.mva_theme_profiles for select to authenticated using ((select auth.uid())=user_id);
create policy theme_profile_insert on public.mva_theme_profiles for insert to authenticated with check ((select auth.uid())=user_id);
create policy theme_profile_update on public.mva_theme_profiles for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);