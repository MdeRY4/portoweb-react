-- Jalankan SQL ini di Supabase Dashboard -> SQL Editor (100% Gratis)
create table if not exists public.transmissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- Aktifkan Row Level Security & izinkan pengunjung mengirim (INSERT) pesan saja
alter table public.transmissions enable row level security;

create policy "Allow public insert transmissions"
  on public.transmissions
  for insert
  to anon
  with check (true);
