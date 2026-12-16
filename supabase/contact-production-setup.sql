-- REVIEW ONLY: no production execution until release approval.
create table public.mva_contact_messages (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now(),
 name text not null default '' check (char_length(name)<=100),
 email text not null check (char_length(email) between 3 and 254 and email ~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'),
 subject text not null check (char_length(subject) between 1 and 150 and btrim(subject) <> ''),
 message text not null check (char_length(message) between 1 and 4000 and btrim(message) <> ''),
 read_at timestamptz
);
alter table public.mva_contact_messages enable row level security;
revoke all on public.mva_contact_messages from public, anon, authenticated;
grant select,insert,update,delete on public.mva_contact_messages to service_role;
create index mva_contact_messages_created_idx on public.mva_contact_messages (created_at desc);

alter table public.mva_contact_messages add column completed_at timestamptz, add column retention_hold boolean not null default false;
create index mva_contact_messages_retention_idx on public.mva_contact_messages (completed_at) where completed_at is not null and retention_hold=false;

-- Isolated contact quota. Review and apply manually before enabling contact.
create table public.mva_contact_quota (
  slot timestamptz primary key,
  attempts integer not null check (attempts between 1 and 20)
);
alter table public.mva_contact_quota enable row level security;
revoke all on public.mva_contact_quota from public, anon, authenticated;
grant select,insert,update,delete on public.mva_contact_quota to service_role;
create function public.mva_contact_take_quota()
returns boolean language plpgsql security invoker set search_path = '' as $$
declare
  current_slot timestamptz := pg_catalog.date_trunc('hour', pg_catalog.now());
  allowed boolean;
begin
  delete from public.mva_contact_quota where slot < current_slot - interval '24 hours';
  insert into public.mva_contact_quota as q (slot, attempts) values (current_slot, 1)
  on conflict (slot) do update set attempts = q.attempts + 1 where q.attempts < 20
  returning true into allowed;
  return coalesce(allowed, false);
end;
$$;
revoke all on function public.mva_contact_take_quota() from public, anon, authenticated;
grant execute on function public.mva_contact_take_quota() to service_role;

-- Retention scheduling is a separate approved deployment step. Do not copy test messages.
