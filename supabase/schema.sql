create table if not exists public.mvp_products(
  id uuid primary key default gen_random_uuid(),
  name text,
  slug text unique,
  price int,
  compare_price int,
  capsules int,
  image_url text,
  description text,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table if not exists public.mvp_orders(
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  customer_name text,
  phone text,
  address text,
  items jsonb,
  total int,
  payment_method text default 'COD',
  status text default 'pending',
  created_at timestamptz default now()
);

alter table public.mvp_products enable row level security;
alter table public.mvp_orders enable row level security;

drop policy if exists "public read mvp_products" on public.mvp_products;
create policy "public read mvp_products" on public.mvp_products for select using(true);

drop policy if exists "public insert mvp_orders" on public.mvp_orders;
create policy "public insert mvp_orders" on public.mvp_orders for insert with check(true);

insert into public.mvp_products(name,slug,price,compare_price,capsules,description) values
('Eyeberry Gold with Lutein','eyeberry-30',840,1050,30,'30 Capsules - Bilberry & Eyebright'),
('Eyeberry Gold with Lutein','eyeberry-60',1600,2100,60,'60 Capsules - Best Value'),
('Eyeberry Gold Family Pack','eyeberry-90',2100,2520,90,'90 Capsules')
on conflict(slug) do nothing;
-- mvp_live_videos + bucket mvp-live-videos: see SQL run in Supabase
