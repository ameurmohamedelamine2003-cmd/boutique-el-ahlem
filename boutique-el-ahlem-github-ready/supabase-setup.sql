-- Boutique el AHLEM database setup
-- Run once in Supabase > SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  price numeric(12,2),
  image_url text,
  category text default 'Robes',
  sizes text[] not null default '{}',
  colors text[] not null default '{}',
  is_available boolean not null default true,
  created_at timestamptz not null default now()
);

-- SECURITY DEFINER lets RLS policies check the admin table safely.
create or replace function public.is_store_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admins where user_id = auth.uid()
  );
$$;

grant execute on function public.is_store_admin() to anon, authenticated;

alter table public.admins enable row level security;
alter table public.products enable row level security;

drop policy if exists "Public can read available products" on public.products;
create policy "Public can read available products" on public.products
for select using (is_available = true or public.is_store_admin());

drop policy if exists "Admins can insert products" on public.products;
create policy "Admins can insert products" on public.products
for insert to authenticated with check (public.is_store_admin());

drop policy if exists "Admins can update products" on public.products;
create policy "Admins can update products" on public.products
for update to authenticated using (public.is_store_admin())
with check (public.is_store_admin());

drop policy if exists "Admins can delete products" on public.products;
create policy "Admins can delete products" on public.products
for delete to authenticated using (public.is_store_admin());

-- Store owner account UID from the supplied Supabase Auth screenshot.
insert into public.admins (user_id)
values ('2cf46333-3706-425e-b6d6-97be59d48d0d')
on conflict (user_id) do nothing;

grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;
