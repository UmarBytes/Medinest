-- Patient records. Run once in Supabase after schema.sql.
-- Who sees what is decided here, by the database, from the person's login:
--   admin: everything. Staff: patients they have a visit with. Patient: their own record.
-- Nobody can delete records through the website.

create table public.profiles (
  id uuid primary key references auth.users (id) on delete restrict,
  role text not null check (role in ('admin', 'nurse', 'caregiver', 'therapist', 'doctor', 'patient')),
  name text not null,
  email text not null unique,
  phone text not null default '',
  active boolean not null default true,
  must_change_password boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.patients (
  id uuid primary key default gen_random_uuid(),
  login_id uuid unique references public.profiles (id) on delete restrict, -- empty until the patient gets a login
  name text not null,
  phone text not null,
  birth_date date,
  gender text not null default '' check (gender in ('', 'female', 'male', 'other')),
  address text not null default '',
  emergency_contact text not null default '',
  blood_group text not null default '',
  conditions text not null default '',
  allergies text not null default '',
  medicines text not null default '',
  created_at timestamptz not null default now()
);

create table public.visits (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients (id) on delete restrict,
  staff_id uuid not null references public.profiles (id) on delete restrict,
  staff_name text not null, -- copied from profiles, so patients never need to read staff contact details
  staff_role text not null,
  service text not null,
  reason text not null, -- the illness or need this visit was for
  visit_at timestamptz not null,
  status text not null default 'scheduled' check (status in ('scheduled', 'done', 'cancelled')),
  findings text not null default '',
  advice text not null default '',
  created_at timestamptz not null default now()
);
create index on public.visits (patient_id, visit_at desc);
create index on public.visits (staff_id, visit_at desc);

create schema if not exists private;
grant usage on schema private to authenticated, service_role;

create function private.my_role() returns text language sql stable security definer set search_path = '' as
$$ select role from public.profiles where id = (select auth.uid()) and active $$;

create function private.can_see_patient(pid uuid) returns boolean language sql stable security definer set search_path = '' as
$$ select case private.my_role()
     when 'admin' then true
     when 'patient' then exists (select 1 from public.patients p where p.id = pid and p.login_id = (select auth.uid()))
     else private.my_role() is not null and exists (
       select 1 from public.visits v where v.patient_id = pid and v.staff_id = (select auth.uid()) and v.status <> 'cancelled')
   end $$;

create function private.fill_visit_staff() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  select name, role into new.staff_name, new.staff_role from public.profiles
    where id = new.staff_id and active and role in ('nurse', 'caregiver', 'therapist', 'doctor');
  if not found then raise exception 'Choose an active staff member'; end if;
  return new;
end $$;
create trigger fill_visit_staff before insert or update of staff_id, staff_name, staff_role on public.visits
  for each row execute function private.fill_visit_staff();

-- The only change staff can make: completing their own scheduled visit. After that only an admin can reopen it.
create function public.finish_visit(visit uuid, new_findings text, new_advice text) returns void
  language plpgsql security definer set search_path = '' as $$
begin
  if coalesce(trim(new_findings), '') = '' or length(new_findings) > 5000 or length(new_advice) > 5000 then
    raise exception 'Findings are required';
  end if;
  update public.visits set status = 'done', findings = trim(new_findings), advice = coalesce(trim(new_advice), '')
    where id = visit and staff_id = (select auth.uid()) and status = 'scheduled'
      and private.my_role() in ('nurse', 'caregiver', 'therapist', 'doctor');
  if not found then raise exception 'This visit cannot be completed'; end if;
end $$;

alter table public.profiles enable row level security;
alter table public.patients enable row level security;
alter table public.visits enable row level security;

create policy "own profile, or admin" on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select private.my_role()) = 'admin');
create policy "see patients" on public.patients for select to authenticated using (private.can_see_patient(id));
create policy "admin adds patients" on public.patients for insert to authenticated with check ((select private.my_role()) = 'admin');
create policy "admin edits patients" on public.patients for update to authenticated
  using ((select private.my_role()) = 'admin') with check ((select private.my_role()) = 'admin');
create policy "see visits" on public.visits for select to authenticated using (private.can_see_patient(patient_id));
create policy "admin adds visits" on public.visits for insert to authenticated with check ((select private.my_role()) = 'admin');
create policy "admin edits visits" on public.visits for update to authenticated
  using ((select private.my_role()) = 'admin') with check ((select private.my_role()) = 'admin');

-- Lists used by the panels. security_invoker keeps the rules above in force.
create view public.patient_list with (security_invoker = true) as
  select p.id, p.name, p.phone, p.login_id is not null as has_login, p.created_at,
    v.visit_at as last_at, v.reason as last_reason, v.service as last_service, v.staff_name as last_staff_name, v.staff_role as last_staff_role
  from public.patients p
  left join lateral (select * from public.visits x where x.patient_id = p.id and x.status = 'done' order by x.visit_at desc limit 1) v on true;
create view public.visit_list with (security_invoker = true) as
  select v.*, p.name as patient_name, p.phone as patient_phone, p.address as patient_address
  from public.visits v join public.patients p on p.id = v.patient_id;

revoke all on public.profiles, public.patients, public.visits, public.patient_list, public.visit_list from anon, authenticated;
grant select on public.profiles, public.patients, public.visits, public.patient_list, public.visit_list to authenticated;
grant insert, update on public.patients, public.visits to authenticated;
grant select, insert, update, delete on public.profiles, public.patients, public.visits to service_role;
revoke all on function public.finish_visit(uuid, text, text) from public, anon;
grant execute on function public.finish_visit(uuid, text, text) to authenticated;
revoke all on all functions in schema private from public;
grant execute on function private.my_role(), private.can_see_patient(uuid) to authenticated, service_role;
