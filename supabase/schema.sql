-- ROOMAZ (Room A to Z) Supabase Schema
-- Run this in your Supabase SQL Editor to initialize tables, RLS policies, and starter products.

create extension if not exists "pgcrypto";

-- 1. Products
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null check (category in ('kitchen', 'bedroom', 'washroom')),
  price_paise integer not null check (price_paise > 0),
  description text not null,
  dimensions text,
  material text,
  image_url text not null,
  in_stock boolean not null default true,
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.products enable row level security;

create policy "Products are viewable by everyone"
  on public.products for select
  using (true);

-- 2. User Profiles (shipping & contact details)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  contact_no text not null default '',
  address text not null default '',
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- 3. Cart Items
create table if not exists public.cart_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  quantity integer not null default 1 check (quantity > 0),
  created_at timestamptz not null default now(),
  unique (user_id, product_id)
);

alter table public.cart_items enable row level security;

create policy "Users can manage own cart"
  on public.cart_items for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 4. Wishlist Items
create table if not exists public.wishlist_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, product_id)
);

alter table public.wishlist_items enable row level security;

create policy "Users can manage own wishlist"
  on public.wishlist_items for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 5. Orders & Order Items
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  razorpay_order_id text unique not null,
  razorpay_payment_id text,
  amount_paise integer not null check (amount_paise > 0),
  status text not null default 'pending' check (status in ('pending', 'paid', 'failed')),
  shipping_name text not null,
  shipping_contact text not null,
  shipping_email text not null,
  shipping_address text not null,
  created_at timestamptz not null default now()
);

alter table public.orders enable row level security;

create policy "Users can view own orders"
  on public.orders for select
  using (auth.uid() = user_id);

create policy "Users can create own orders"
  on public.orders for insert
  with check (auth.uid() = user_id);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid not null references public.products(id),
  quantity integer not null check (quantity > 0),
  price_paise integer not null check (price_paise > 0)
);

alter table public.order_items enable row level security;

create policy "Users can view own order items"
  on public.order_items for select
  using (
    exists (
      select 1 from public.orders
      where orders.id = order_items.order_id
        and orders.user_id = auth.uid()
    )
  );

-- Auto-create profile row on Google / OAuth signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', ''),
    coalesce(new.email, '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Seed Starter Placeholder Products (Kitchen, Bedroom, Washroom)
insert into public.products (slug, title, category, price_paise, description, dimensions, material, image_url, featured)
values
  ('kyoto-stoneware-pour-over', 'Kyoto Stoneware Pour-Over Set', 'kitchen', 249900, 'Matte olive-glazed ceramic dripper and carafe crafted for clean morning extraction and architectural counter presence.', '14 x 14 x 21 cm', 'Kiln-fired Stoneware', '/images/products/kitchen-pourover.svg', true),
  ('monolith-teak-serving-board', 'Monolith Teak Serving Board', 'kitchen', 189900, 'Solid seasoned teak board with chamfered underside grip and subtle juice channel for daily prep or table service.', '42 x 24 x 2.5 cm', 'Seasoned Burma Teak', '/images/products/kitchen-board.svg', true),
  ('atelier-spice-canister-trio', 'Atelier Ceramic Canister Trio', 'kitchen', 329900, 'Set of three airtight matte stoneware canisters with brushed brass scoops for coffee, tea, and whole spices.', '10 x 10 x 13 cm each', 'Stoneware & Beechwood', '/images/products/kitchen-canisters.svg', false),
  ('linen-architect-duvet-set', 'Linen Architect Duvet Set', 'bedroom', 649900, 'Breathable stonewashed European flax linen duvet cover and two shams in warm chalk white with olive piping.', 'Queen · 228 x 228 cm', '100% French Flax Linen', '/images/products/bedroom-linen.svg', true),
  ('olive-ribbed-bedside-carafe', 'Olive Ribbed Bedside Carafe', 'bedroom', 149900, 'Hand-blown borosilicate glass carafe with a nesting tumbler lid that keeps nightstand water dust-free.', '9 x 9 x 22 cm', 'Borosilicate Glass', '/images/products/bedroom-carafe.svg', true),
  ('nordic-ash-valet-tray', 'Nordic Ash Bedside Valet Tray', 'bedroom', 169900, 'Milled solid ash catchall with divided compartments for watches, rings, keys, and daily carry.', '26 x 16 x 2.8 cm', 'Solid Ash Wood', '/images/products/bedroom-valet.svg', false),
  ('travertine-bath-amenity-set', 'Travertine Bath Amenity Set', 'washroom', 279900, 'Four-piece washroom counter set featuring soap dispenser, tumbler, toothbrush vessel, and slotted soap dish.', 'Tray 28 x 11 cm', 'Honed Resin-Stone', '/images/products/washroom-set.svg', true),
  ('waffle-weave-organic-towel-pair', 'Waffle-Weave Organic Towel Pair', 'washroom', 219900, 'Quick-drying honeycomb weave bath sheets in deep olive and undyed ivory with reinforced hanging loops.', '75 x 150 cm (Set of 2)', '450 GSM Organic Cotton', '/images/products/washroom-towels.svg', true),
  ('fluted-amber-soap-dispenser', 'Fluted Glass Soap Dispenser', 'washroom', 119900, 'Refillable heavy-base fluted glass pump bottle with matte black stainless collar for hand wash or lotion.', '8 x 8 x 19 cm', 'Fluted Glass & 304 Steel', '/images/products/washroom-dispenser.svg', false)
on conflict (slug) do nothing;
