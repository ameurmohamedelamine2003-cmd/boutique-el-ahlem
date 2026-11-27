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

-- Guest orders: customers do not need an account. Public users can only create
-- an order; only authenticated store admins can read or update orders.
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  unit_price numeric(12,2),
  quantity integer not null default 1 check (quantity between 1 and 20),
  size text,
  color text,
  customer_name text not null,
  phone text not null,
  delivery_address text,
  notes text,
  status text not null default 'new' check (status in ('new','confirmed','preparing','shipped','completed','cancelled')),
  created_at timestamptz not null default now()
);
alter table public.orders enable row level security;
drop policy if exists "Guests can create orders" on public.orders;
create policy "Guests can create orders" on public.orders
for insert to anon, authenticated
with check (status = 'new' and quantity between 1 and 20);
drop policy if exists "Admins can view orders" on public.orders;
create policy "Admins can view orders" on public.orders
for select to authenticated using (public.is_store_admin());
drop policy if exists "Admins can update orders" on public.orders;
create policy "Admins can update orders" on public.orders
for update to authenticated using (public.is_store_admin())
with check (public.is_store_admin());
grant insert on public.orders to anon, authenticated;
grant select, update on public.orders to authenticated;
