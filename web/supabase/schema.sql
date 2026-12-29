-- Run once in Supabase: SQL Editor > New query > paste > Run.
-- Only the website's server (secret key) can use these tables. Visitors cannot read or write them.

create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  request_key text not null unique, -- a retried form is saved once
  first_name text not null,
  last_name text not null default '',
  email text not null,
  phone text not null,
  reason text not null,
  interests text[] not null,
  callback_times text[] not null,
  source_page text not null default '',
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  created_at timestamptz not null default now()
);

create table public.partner_requests (
  id uuid primary key default gen_random_uuid(),
  request_key text not null unique,
  name text not null,
  organisation text not null,
  email text not null,
  phone text not null,
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  created_at timestamptz not null default now()
);

alter table public.enquiries enable row level security;
alter table public.partner_requests enable row level security;
revoke all on public.enquiries, public.partner_requests from anon, authenticated;
grant select, insert, update, delete on public.enquiries, public.partner_requests to service_role;

-- Job applications. "files" holds the private Cloudinary file ids.
create table public.applications (
  id uuid primary key default gen_random_uuid(),
  request_key text not null unique,
  role text not null,
  name text not null,
  email text not null,
  phone text not null,
  experience text not null default '',
  files text[] not null,
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  created_at timestamptz not null default now()
);
alter table public.applications enable row level security;
revoke all on public.applications from anon, authenticated;
grant select, insert, update, delete on public.applications to service_role;
