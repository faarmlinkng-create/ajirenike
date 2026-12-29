-- Run this once inside Supabase Dashboard -> SQL Editor -> New Query -> Run

create table if not exists public.leads (
  id text primary key,
  full_name text not null,
  email text not null,
  whatsapp text not null,
  business_name text,
  type text not null default 'lead_magnet',
  status text not null default 'New',
  source text not null default 'Website',
  budget text,
  service_interest text,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.bookings (
  id text primary key,
  client_name text not null,
  business_name text not null,
  email text not null,
  whatsapp text not null,
  service text not null,
  date text not null,
  time text not null,
  amount text not null,
  payment_status text not null default 'Pending',
  status text not null default 'Confirmed',
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id text primary key,
  buyer_name text not null,
  email text not null,
  whatsapp text not null,
  product_slug text not null,
  product_title text not null,
  product_type text not null,
  amount text not null,
  payment_method text not null,
  transfer_ref text,
  status text not null default 'Paid',
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  slug text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.traffic (
  id bigserial primary key,
  path text not null,
  source text not null default 'Direct',
  device text not null default 'Mobile',
  timestamp timestamptz not null default now()
);
