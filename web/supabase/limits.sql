-- Limits how often one visitor can send forms or try passwords. Run once in Supabase after records.sql.
-- Only a scrambled form of the visitor's address is stored, and it is removed after the limit ends.
create schema if not exists private;
create table private.rate_limits (key text primary key, hits int not null, resets_at timestamptz not null);
create index on private.rate_limits (resets_at);
alter table private.rate_limits enable row level security;
revoke all on private.rate_limits from public, anon, authenticated;

create function public.allow_request(limit_key text, max_hits int, period_seconds int) returns boolean
  language plpgsql security definer set search_path = '' as $$
declare n int;
begin
  delete from private.rate_limits where resets_at < now() and key <> limit_key;
  insert into private.rate_limits as r values (limit_key, 1, now() + make_interval(secs => period_seconds))
    on conflict (key) do update set
      hits = case when r.resets_at < now() then 1 else r.hits + 1 end,
      resets_at = case when r.resets_at < now() then excluded.resets_at else r.resets_at end
    returning hits into n;
  return n <= max_hits;
end $$;
revoke all on function public.allow_request(text, int, int) from public, anon, authenticated;
grant execute on function public.allow_request(text, int, int) to service_role;
