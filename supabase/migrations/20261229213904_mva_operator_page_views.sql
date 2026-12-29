-- Aggregate page views; no per-user, IP, cookie or event history.
create schema if not exists mva_stats_internal;
revoke all on schema mva_stats_internal from public, anon, authenticated;
create table if not exists mva_stats_internal.page_views (
  environment text not null check (environment in ('production','preview')),
  page_key text not null check (page_key in ('home','diary','learn','community','forum','privateReports','strains','devices','quests','gallery','plantCatalog','guestbook','settings','backup','links','contact','more','about')),
  total bigint not null default 0 check(total>=0),
  primary key(environment,page_key)
);
alter table mva_stats_internal.page_views enable row level security;
revoke all on mva_stats_internal.page_views from public, anon, authenticated;
create or replace function public.mva_record_page_view(p_environment text,p_page text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if p_environment not in ('production','preview') or p_page not in ('home','diary','learn','community','forum','privateReports','strains','devices','quests','gallery','plantCatalog','guestbook','settings','backup','links','contact','more','about') or p_environment is null or p_page is null then
    raise exception 'Invalid page' using errcode='22023';
  end if;
  insert into mva_stats_internal.page_views(environment,page_key,total) values(p_environment,p_page,1)
  on conflict(environment,page_key) do update set total=mva_stats_internal.page_views.total+1;
end;
$$;
revoke all on function public.mva_record_page_view(text,text) from public, anon, authenticated;
grant execute on function public.mva_record_page_view(text,text) to anon,authenticated;
create or replace function public.mva_operator_page_views(p_environment text)
returns table(page_key text,total text) language plpgsql stable security definer set search_path = '' as $$
begin
  if auth.uid() is null or not exists (
    select 1 from auth.users u where u.id=auth.uid() and u.email_confirmed_at is not null
      and u.is_anonymous is not true and u.raw_app_meta_data->>'mva_preview_message_operator'='true'
  ) then raise exception 'Operator access required' using errcode='42501'; end if;
  if p_environment not in ('production','preview') or p_environment is null then raise exception 'Invalid environment' using errcode='22023'; end if;
  return query select v.page_key,v.total::text from mva_stats_internal.page_views v where v.environment=p_environment;
end;
$$;
revoke all on function public.mva_operator_page_views(text) from public, anon, authenticated;
grant execute on function public.mva_operator_page_views(text) to authenticated;
