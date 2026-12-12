/**
 * Aarha Jewels — Planned Supabase Production Architecture & SQL Schema Blueprint
 *
 * BOUNDARY NOTICE:
 * Supabase is intentionally NOT connected in this phase.
 * This module documents the target relational schema, Row-Level Security (RLS) policies,
 * Storage buckets, and RPC constraints ready for final backend wiring.
 */

export const SUPABASE_SCHEMA_BLUEPRINT = `
-- 1. User Profiles (extends auth.users)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  phone text,
  role text not null default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz not null default now()
);

-- 2. Customer Delivery Addresses
create table public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  label text not null default 'Home',
  full_name text not null,
  phone text not null,
  address_line1 text not null,
  address_line2 text,
  city text not null,
  state text not null,
  pincode text not null check (pincode ~ '^[0-9]{6}$'),
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

-- 3. Categories & Products (with soft-archive protection)
create table public.categories (
  id text primary key,
  name text not null,
  display_order int not null default 0,
  is_active boolean not null default true
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  sku text unique,
  name text not null,
  description text not null,
  category_id text not null references public.categories(id),
  subcategory text not null,
  price_inr numeric(10, 2) not null check (price_inr > 0),
  stock_quantity int not null default 0 check (stock_quantity >= 0),
  dimensions text not null,
  material text,
  stone_detail text,
  primary_image_path text not null,
  secondary_image_path text,
  available_sizes jsonb, -- null/empty unless catalogue supplies variants
  is_active boolean not null default true,
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Orders & Immutable Item Snapshots
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  user_id uuid not null references public.profiles(id),
  shipping_snapshot jsonb not null,
  subtotal_inr numeric(10, 2) not null,
  delivery_charge_inr numeric(10, 2) not null,
  grand_total_inr numeric(10, 2) not null,
  policy_acknowledged_at timestamptz not null,
  status text not null default 'Pending Payment' check (
    status in ('Pending Payment','Payment Failed','Confirmed','Processing','Shipped','Delivered','Cancelled','Refunded')
  ),
  payment_status text not null default 'Awaiting Payment' check (
    payment_status in ('Awaiting Payment','Verification Pending','Verified','Failed')
  ),
  created_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete restrict,
  product_name_snapshot text not null,
  unit_price_snapshot numeric(10, 2) not null,
  quantity int not null check (quantity > 0),
  selected_option text
);

-- 5. Manual Payment Proofs & Admin Verification Audit
create table public.payment_verifications (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null unique references public.orders(id) on delete cascade,
  customer_reference_utr text not null,
  proof_storage_path text,
  submitted_at timestamptz not null default now(),
  verification_status text not null default 'Verification Pending' check (
    verification_status in ('Verification Pending','Verified','Failed')
  ),
  verified_by uuid references public.profiles(id),
  verified_at timestamptz,
  reason text
);

create table public.order_status_history (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  previous_status text,
  new_status text not null,
  changed_by uuid not null references public.profiles(id),
  reason text,
  created_at timestamptz not null default now()
);

-- 6. Customer Enquiries
create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  topic text not null,
  message text not null,
  status text not null default 'New' check (status in ('New','In Progress','Resolved')),
  admin_note text,
  created_at timestamptz not null default now()
);

-- Required Storage Buckets:
-- 1) 'product-images' (public read, admin write)
-- 2) 'payment-proofs' (private: owner insert/read, admin read)
`;
