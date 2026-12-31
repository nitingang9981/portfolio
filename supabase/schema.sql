-- Search index and daily limits for Ask Nitin. Run once in the Supabase SQL editor.
create extension if not exists vector with schema extensions;

create table if not exists public.passages (
  id text primary key,                         -- hash of the passage text
  embedding extensions.vector(384) not null    -- from the gte-small model
);

create table if not exists public.turns (
  day date not null,
  visitor text not null,                       -- keyed hash that changes daily, never an IP address
  used int not null default 0,
  primary key (day, visitor)
);

-- No policies: only the server, using the service role, can read or write.
alter table public.passages enable row level security;
alter table public.turns enable row level security;

create or replace function public.match_passages(query extensions.vector(384), n int)
returns table (id text, score float8)
language sql stable
set search_path = public, extensions
as $fn$
  select p.id, 1 - (p.embedding <=> query)
  from public.passages p
  order by p.embedding <=> query
  limit n;
$fn$;

-- Counts one typed question. Returns 'ok', 'visitor' or 'total' (which limit was hit).
create or replace function public.take_turn(p_visitor text, p_per_visitor int, p_total int)
returns text
language plpgsql
set search_path = public
as $fn$
declare
  today date := (now() at time zone 'utc')::date;
  mine int;
  everyone int;
begin
  delete from public.turns where day < today - 1;
  insert into public.turns (day, visitor, used) values (today, '*', 0) on conflict do nothing;
  select used into everyone from public.turns where day = today and visitor = '*' for update;
  if everyone >= p_total then return 'total'; end if;
  select used into mine from public.turns where day = today and visitor = p_visitor;
  if coalesce(mine, 0) >= p_per_visitor then return 'visitor'; end if;
  insert into public.turns (day, visitor, used) values (today, p_visitor, 1)
    on conflict (day, visitor) do update set used = public.turns.used + 1;
  update public.turns set used = used + 1 where day = today and visitor = '*';
  return 'ok';
end;
$fn$;

revoke all on function public.match_passages(extensions.vector, int) from public, anon, authenticated;
revoke all on function public.take_turn(text, int, int) from public, anon, authenticated;
grant execute on function public.match_passages(extensions.vector, int) to service_role;
grant execute on function public.take_turn(text, int, int) to service_role;
grant all on table public.passages, public.turns to service_role;
