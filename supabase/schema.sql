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

drop policy if exists "Products are viewable by everyone" on public.products;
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

drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.profiles;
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

drop policy if exists "Users can manage own cart" on public.cart_items;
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

drop policy if exists "Users can manage own wishlist" on public.wishlist_items;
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

drop policy if exists "Users can view own orders" on public.orders;
create policy "Users can view own orders"
  on public.orders for select
  using (auth.uid() = user_id);

drop policy if exists "Users can create own orders" on public.orders;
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

drop policy if exists "Users can view own order items" on public.order_items;
create policy "Users can view own order items"
  on public.order_items for select
  using (
    exists (
      select 1 from public.orders
      where orders.id = order_items.order_id
        and orders.user_id = auth.uid()
    )
  );

-- Grant table privileges for Supabase anon & authenticated roles
grant usage on schema public to anon, authenticated;
grant select on table public.products to anon, authenticated;
grant select, insert, update, delete on table public.profiles, public.cart_items, public.orders, public.order_items to authenticated;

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

-- Seed 35 ROOMAZ Products (15 Household Needs + 20 Kitchen Needs)
delete from public.products where slug in (
  'kyoto-stoneware-pour-over',
  'monolith-teak-serving-board',
  'atelier-spice-canister-trio',
  'linen-architect-duvet-set',
  'olive-ribbed-bedside-carafe',
  'nordic-ash-valet-tray',
  'travertine-bath-amenity-set',
  'waffle-weave-organic-towel-pair',
  'fluted-amber-soap-dispenser'
);

insert into public.products (slug, title, category, price_paise, description, dimensions, material, image_url, featured)
values
  ('transparent-self-adhesive-flower-wall-hook', 'Transparent Self-Adhesive Flower Wall Hook (1 Pc)', 'kitchen', 7900, 'Keep keys, kitchen utensils, and daily accessories neatly organized without drilling holes. Features a clear square adhesive pad with a flower-shaped center that blends seamlessly onto smooth tiles, glass, or walls.', '6 x 6 cm', 'Clear PVC & Stainless Hook', '/product_images/22240_adhesive_flower_wall_hook_1pc/01.jpg', true),
  ('heavy-duty-waterproof-self-adhesive-wall-hook', 'Heavy-Duty Waterproof Self-Adhesive Wall Hook (1 Pc)', 'kitchen', 9900, 'Strong, punch-free wall hook built for reliable everyday hanging in kitchens, bathrooms, and bedrooms. Moisture-resistant adhesive mounts cleanly on smooth surfaces with no tools or wall damage required.', '7 x 7 cm', 'Waterproof Acrylic & Steel', '/product_images/15640_heavy_duty_wall_clip_1pc_no2/01.jpg', true),
  ('storenzo-washing-machine-deep-cleaner-tablet', 'Storenzo Washing Machine Deep Cleaner Tablet', 'washroom', 14900, 'Restore your washing machine''s freshness with this active-oxygen descaler tablet. Dissolves hidden grime, soap scum, and mineral buildup in drums and pipes while leaving a clean lavender scent. Safe for front-load and top-load washers.', 'Single Tablet', 'Active-Oxygen Descaler', '/product_images/1402_washing_descaler_tablet/01.jpg', true),
  ('glimmerhome-transparent-strong-hold-wall-hook', 'GlimmerHome Transparent Strong-Hold Wall Hook', 'bedroom', 8900, 'Invisible, damage-free hanging solution for light to medium household items. Made from durable plastic with a high-strength adhesive backing for smooth tiles, glass, metal, and painted walls—ideal for rentals.', '6 x 6 cm', 'Durable ABS & Clear Adhesive', '/product_images/7432_trans_adh_female_hook/01.jpg', false),
  ('glimmerhome-crystal-diamond-cabinet-knob', 'GlimmerHome Crystal Diamond Self-Adhesive Cabinet Knob', 'bedroom', 12900, 'Upgrade cabinets, drawers, and wardrobes in seconds with this sparkling diamond-cut crystal knob. Tool-free peel-and-stick installation delivers an instant touch of elegance without screws or drilling.', '4 x 4 x 3.5 cm', 'Faceted Crystal & Adhesive Base', '/product_images/17798_diamond_adhesive_knobs_1pc/01.jpg', true),
  ('writable-self-adhesive-rectangular-label-stickers', 'Writable Self-Adhesive Rectangular Label Stickers', 'kitchen', 11900, 'Organize pantry jars, storage bins, and office files effortlessly. Strong adhesive paper sticks securely to smooth surfaces, offering ample rectangular space for clear handwriting or printed labels.', '7.5 x 3.5 cm per label', 'Matte Writable Adhesive Paper', '/product_images/21513_writable_label_sticker_1_sheets_n02/01.jpg', false),
  ('instant-screw-fit-zipper-repair-kit', 'Instant Screw-Fit Zipper Repair Kit with Pull Cord', 'bedroom', 13900, 'Fix broken zippers on jackets, backpacks, and luggage in minutes. Includes a molded slider, threaded screw, nut, and sturdy pull cord for a secure, tool-free repair that saves your favorite gear.', 'Universal Fit', 'Zinc Alloy & Nylon Cord', '/product_images/27206_zipper_repair_kit_1set/01.jpg', false),
  ('velvabloom-waterproof-disposable-shower-cap', 'VelvaBloom Waterproof Disposable Shower Cap (1 Pc)', 'washroom', 4900, 'Keep hair dry and protected during showers, spa treatments, or travel. Individually wrapped for hygiene, this clear waterproof cap features a soft, stretchy elastic band for a comfortable fit on all hair lengths.', 'Free Size', 'Waterproof PE & Elastic', '/product_images/12737_disposable_shower_caps_1pc/01.jpg', false),
  ('phobia-child-proof-electric-socket-safety-covers', 'PHOBIA Child-Proof Electric Socket Safety Covers', 'bedroom', 15900, 'Protect curious little hands from electrical hazards with these snug-fitting plug protectors. Crafted from durable, non-toxic ABS plastic for Indian sockets, they are easy for adults to transfer and remove.', 'Standard Indian Socket Fit', 'Non-Toxic ABS Plastic', '/product_images/1230_safety_cover_socket_small/01.jpg', true),
  ('wonder-fresh-fast-acting-drain-cleaner-powder', 'Wonder Fresh Fast-Acting Drain Cleaner Powder (50g)', 'washroom', 12900, 'Clear stubborn sink and bathroom clogs fast. This 50g powder formula rapidly dissolves grease, hair, food scraps, and soap residue while eliminating foul odors. Safe for standard home plumbing and septic tanks.', '50 g Pack', 'Fast-Acting Drain Formula', '/product_images/1383_drain_cleaner_50g/01.jpg', false),
  ('freshaura-twin-door-draft-stopper-36-inch', 'FreshAura Twin Door Draft Stopper – 36 Inch', 'bedroom', 24900, 'Block drafts, dust, noise, and pests with this double-sided 36-inch under-door seal. Easily trimmable to fit your door, its washable fabric glides smoothly over tiles, wood, and carpet to help lower energy bills.', '36 Inch (Trimmable)', 'Washable Fabric & Foam Core', '/product_images/1752_36inch_door_d_guard/01.jpg', true),
  ('soft-fabric-peel-and-stick-toilet-seat-cover-pads', 'Soft Fabric Peel-and-Stick Toilet Seat Cover Pads (1 Pair)', 'washroom', 17900, 'Add instant warmth and cushioned comfort to your bathroom with this light blue toilet seat pad pair. Features a soft textured fabric top, curved two-piece fit, and easy peel-off adhesive backing.', 'Universal Curved Pair', 'Soft Textured Fabric', '/product_images/22264_toilet_seat_cover_1pair/01.jpg', false),
  ('no-drill-adhesive-towel-rod-holder-wall-mount', 'No-Drill Adhesive Towel Rod Holder & Wall Mount', 'washroom', 29900, 'Hang towels and bath accessories neatly without drilling into tiles. Features a strong, damage-free adhesive mount with a sleek towel rod and utility hooks—perfect for compact bathrooms, kitchens, and rental homes.', '40 x 7 cm', 'Powder-Coated Aluminum & Adhesive', '/product_images/7430_self_adhesive_wall_hook_1pc/01.jpg', true),
  ('automatic-blue-toilet-bowl-cleaner-tablets-10-pack', 'Automatic Blue Toilet Bowl Cleaner Tablets (10 Pack)', 'washroom', 19900, 'Keep your toilet sparkling clean and fresh with every flush. Simply drop one tablet into the tank to fight stains, limescale, and hard water rings while deodorizing with a clean blue tint—lasts for months.', '10 Tablets Pack', 'Concentrated Descaling Tablets', '/product_images/1247_toilet_cleaner_10pc/01.jpg', false),
  ('biodegradable-leak-proof-garbage-bags-45x45', 'Biodegradable Leak-Proof Garbage Bags (45x45 cm)', 'kitchen', 16900, 'Dispose of daily household waste cleanly and responsibly. Sized at 45x45 cm for kitchen, bathroom, and office bins, these tear-resistant, leak-proof bags offer reliable strength with an eco-friendly design.', '45 x 45 cm', 'Biodegradable Polymer Film', '/product_images/9746_garbage_bag_45x45cm_1pc/01.jpg', true),
  ('airtight-food-storage-bag-500ml', 'Airtight Food Storage Bag – Reusable Zipper Pouch 500ml | Organivo', 'kitchen', 14900, 'Kitchen essential from ROOMAZ (SKU: 1074_medium_jar_pouch). Full product description coming soon.', '500 ml', 'Food-Grade Reusable Pouch', '/product_images/1074_medium_jar_pouch/01.jpg', true),
  ('silicone-cooking-spatula-18cm', 'Silicone Cooking Spatula – 18 cm Heat Resistant | Bake & Dwell', 'kitchen', 12900, 'Kitchen essential from ROOMAZ (SKU: 12248_silicone_cooking_spatula_1pc_no3). Full product description coming soon.', '18 cm', 'Heat-Resistant Silicone', '/product_images/12248_silicone_cooking_spatula_1pc_no3/01.jpg', false),
  ('self-adhesive-plastic-wall-hook-cord-organizer', 'Self Adhesive Plastic Wall Hook and Cord Organizer for Kitchen Appliances', 'kitchen', 8900, 'Kitchen essential from ROOMAZ (SKU: 23112_plastic_self_adhesive_wall_hook_1pc). Full product description coming soon.', null, 'Durable Plastic & Adhesive', '/product_images/23112_plastic_self_adhesive_wall_hook_1pc/01.jpg', false),
  ('microfiber-scrubber-cloth-velvet-wipe', 'Microfiber Scrubber Cloth – Non-Scratch Kitchen Clean | Velvet Wipe', 'kitchen', 9900, 'Kitchen essential from ROOMAZ (SKU: 5564_multi_microfiber_scrubber_1pc). Full product description coming soon.', null, 'Non-Scratch Microfiber', '/product_images/5564_multi_microfiber_scrubber_1pc/01.jpg', false),
  ('snail-orange-peeler-ring-design', 'Snail Orange Peeler – Easy Ring Design for Mess-Free Citrus | Quickslice', 'kitchen', 6900, 'Kitchen essential from ROOMAZ (SKU: 0187_orange_peeler). Full product description coming soon.', null, 'Food-Safe ABS', '/product_images/0187_orange_peeler/01.jpg', false),
  ('kitchen-cleaning-towel-velvet-wipe', 'Kitchen Cleaning Towel – Highly Absorbent & Durable | Velvet Wipe', 'kitchen', 11900, 'Kitchen essential from ROOMAZ (SKU: 2503_small_kitchen_towel). Full product description coming soon.', null, 'Absorbent Microfiber', '/product_images/2503_small_kitchen_towel/01.jpg', false),
  ('mini-heat-sealer-portable-food-bag-sealer', 'Mini Heat Sealer – Portable Food Bag Sealing Machine | XcelCraft', 'kitchen', 24900, 'Kitchen essential from ROOMAZ (SKU: 0215_sealing_machine). Full product description coming soon.', null, 'ABS & Ceramic Heating Element', '/product_images/0215_sealing_machine/01.jpg', true),
  ('bottle-cleaning-brush-velvet-wipe', 'Bottle Cleaning Brush – Deep Clean for Bottles & Jars | Velvet Wipe', 'kitchen', 13900, 'Kitchen essential from ROOMAZ (SKU: 6151a_bottle_cleaning_brush). Full product description coming soon.', null, 'Soft Bristles & Ergonomic Handle', '/product_images/6151a_bottle_cleaning_brush/01.jpg', false),
  ('soap-dispenser-clear-refillable-pump-bottle', 'Soap Dispenser – Clear Refillable Pump Bottle | VelvetBubbles', 'kitchen', 19900, 'Kitchen essential from ROOMAZ (SKU: 6870_snapsink_dispenser_with_pump). Full product description coming soon.', null, 'Clear Polymer & Pump', '/product_images/6870_snapsink_dispenser_with_pump/01.jpg', false),
  ('palm-dish-brush-multifunctional-kitchen-scrubber', 'Palm Dish Brush – Multifunctional Kitchen Scrubber for Pots & Sink | Velvet Wipe', 'kitchen', 11900, 'Kitchen essential from ROOMAZ (SKU: 5304_dish_scrubber_1pc). Full product description coming soon.', null, 'Nylon Bristles & Grip Cap', '/product_images/5304_dish_scrubber_1pc/01.jpg', false),
  ('handheld-mini-sponge-mop-squeeze-cleaner', 'Handheld Mini Sponge Mop Squeeze Cleaner for Kitchen Counter and Glass', 'kitchen', 22900, 'Kitchen essential from ROOMAZ (SKU: 22239_handheld_mini_cleaning_mop). Full product description coming soon.', null, 'PVA Sponge & ABS Squeeze Handle', '/product_images/22239_handheld_mini_cleaning_mop/01.jpg', true),
  ('reusable-food-storage-bag-1000ml', 'Reusable Food Storage Bag – Airtight Mason Jar Zipper 1000ml | Organivo', 'kitchen', 17900, 'Kitchen essential from ROOMAZ (SKU: 1075_big_jar_pouch). Full product description coming soon.', '1000 ml', 'Food-Grade Reusable Pouch', '/product_images/1075_big_jar_pouch/01.jpg', false),
  ('garlic-press-rocking-stainless-steel-mincer', 'Garlic Press – Rocking Stainless Steel Ginger Mincer for Kitchen | GripChef', 'kitchen', 21900, 'Kitchen essential from ROOMAZ (SKU: 2350_loose_round_garlic_press). Full product description coming soon.', null, 'Stainless Steel & Grip Handle', '/product_images/2350_loose_round_garlic_press/01.jpg', true),
  ('stainless-steel-mesh-strainer-bowl-colander', 'Stainless Steel Mesh Strainer Bowl Colander for Rinsing and Draining Food', 'kitchen', 26900, 'Kitchen essential from ROOMAZ (SKU: 24078_ss_mesh_strainer_bowl_colander_1pc). Full product description coming soon.', null, 'Stainless Steel Mesh', '/product_images/24078_ss_mesh_strainer_bowl_colander_1pc/01.jpg', true),
  ('oil-dispenser-bottle-2in1-silicone-brush', 'Oil Dispenser Bottle – 2-in-1 with Silicone Brush | Own Hydrate', 'kitchen', 23900, 'Kitchen essential from ROOMAZ (SKU: 10107_2in1_oil_dispenser_bottle_n_brush). Full product description coming soon.', null, 'Glass Bottle & Silicone Basting Brush', '/product_images/10107_2in1_oil_dispenser_bottle_n_brush/01.jpg', true),
  ('snack-bag-clips-18-pc-set', 'Snack Bag Clips, pouch clip, food clip – 18 Pc Multicolour Set | Tidy Table', 'kitchen', 14900, 'Kitchen essential from ROOMAZ (SKU: 0105_food_clip_18pc). Full product description coming soon.', '18 Pieces Set', 'Durable Food-Safe Plastic', '/product_images/0105_food_clip_18pc/01.jpg', false),
  ('stainless-steel-potato-masher-plastic-handle', 'Stainless Steel Potato Masher with Plastic Handle for Pav Bhaji and Vegetables (1 Pc)', 'kitchen', 15900, 'Kitchen essential from ROOMAZ (SKU: 26304_plastic_handle_potato_masher). Full product description coming soon.', null, 'Stainless Steel & Plastic Handle', '/product_images/26304_plastic_handle_potato_masher/01.jpg', false),
  ('microfiber-kitchen-towel-with-loop', 'Microfiber Kitchen Towel with Loop – Soft, Quick-Dry & Absorbent', 'kitchen', 10900, 'Kitchen essential from ROOMAZ (SKU: 5040_kitchen_towel_napkin_1pc). Full product description coming soon.', null, 'Quick-Dry Microfiber', '/product_images/5040_kitchen_towel_napkin_1pc/01.jpg', false),
  ('2-in-1-fruit-carving-tool-watermelon-cutter', '2 In 1 Fruit Carving Tool Watermelon Cutter Melon Baller Scoop Knife', 'kitchen', 13900, 'Kitchen essential from ROOMAZ (SKU: 5335_watermelon_cutter_scoop). Full product description coming soon.', null, 'Stainless Steel & PP Handle', '/product_images/5335_watermelon_cutter_scoop/01.jpg', false),
  ('garbage-bag-holder-kitchen-door-storage', 'Garbage Bag Holder – Kitchen Door & Cupboard Storage | Storenzo', 'kitchen', 18900, 'Kitchen essential from ROOMAZ (SKU: 1118_garbage_bag_holder). Full product description coming soon.', null, 'Sturdy PP Plastic', '/product_images/1118_garbage_bag_holder/01.jpg', false)
on conflict (slug) do update set
  title = excluded.title,
  category = excluded.category,
  price_paise = excluded.price_paise,
  description = excluded.description,
  dimensions = excluded.dimensions,
  material = excluded.material,
  image_url = excluded.image_url,
  featured = excluded.featured;
