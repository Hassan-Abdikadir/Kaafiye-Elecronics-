-- Kaafiye Electronics — Supabase PostgreSQL Schema
-- Run this file in Supabase SQL Editor

create extension if not exists pgcrypto;

-- 1. Categories
create table if not exists public.categories (
  id bigint generated always as identity primary key,
  slug text not null unique,
  name_en text not null,
  name_so text not null,
  icon_type text not null default 'phone',
  created_at timestamptz not null default now()
);

-- 2. Products
create table if not exists public.products (
  id bigint generated always as identity primary key,
  category_slug text not null references public.categories(slug) on update cascade on delete restrict,
  icon_type text not null,
  name text not null,
  specs text not null,
  price numeric(10, 2) not null check (price >= 0),
  old_price numeric(10, 2) default 0 check (old_price >= 0),
  accent_color text not null default '#e10600',
  image_url text,
  in_stock boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_products_category_slug on public.products (category_slug);
create index if not exists idx_products_in_stock on public.products (in_stock);

-- 3. Orders
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  customer_phone text not null,
  customer_city text,
  payment_method text not null default 'cash_on_delivery',
  total_amount numeric(10, 2) not null check (total_amount >= 0),
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'shipped', 'delivered', 'cancelled')),
  notes text,
  created_at timestamptz not null default now()
);

create index if not exists idx_orders_status on public.orders (status);
create index if not exists idx_orders_created_at on public.orders (created_at desc);

-- 4. Order Items
create table if not exists public.order_items (
  id bigint generated always as identity primary key,
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id bigint not null references public.products(id) on delete restrict,
  quantity integer not null check (quantity > 0),
  unit_price numeric(10, 2) not null check (unit_price >= 0)
);

create index if not exists idx_order_items_order_id on public.order_items (order_id);
create index if not exists idx_order_items_product_id on public.order_items (product_id);

-- 5. Contact Messages
create table if not exists public.contact_messages (
  id bigint generated always as identity primary key,
  name text not null,
  email text,
  phone text,
  message text not null,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security (RLS)
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.contact_messages enable row level security;

-- Public read access for catalog tables
create policy "Public read categories"
  on public.categories for select
  using (true);

create policy "Public read products"
  on public.products for select
  using (true);

-- Public insert access for orders & contact messages (reads restricted to service role)
create policy "Public create orders"
  on public.orders for insert
  with check (true);

create policy "Public create order items"
  on public.order_items for insert
  with check (true);

create policy "Public create contact messages"
  on public.contact_messages for insert
  with check (true);
