-- Run this in your Supabase SQL Editor to create the contact_messages table.

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

-- Allow anonymous inserts only if you use the anon key;
-- when using SUPABASE_SERVICE_ROLE_KEY in /api/contact, RLS is bypassed safely on the server.
create policy "Allow public contact form inserts"
  on public.contact_messages
  for insert
  to anon
  with check (true);
