-- Drop tables if they exist to start fresh
drop table if exists cart_items;
drop table if exists products;
drop table if exists profiles; -- Optional if you want to reset profiles too

-- Create a table for public profiles using Supabase Auth
create table profiles (
  id uuid references auth.users on delete cascade not null primary key,
  updated_at timestamp with time zone,
  full_name text,
  avatar_url text,
  website text,

  constraint username_length check (char_length(full_name) >= 3)
);

-- Set up Row Level Security (RLS)
alter table profiles enable row level security;

create policy "Public profiles are viewable by everyone." on profiles
  for select using (true);

create policy "Users can insert their own profile." on profiles
  for insert with check (auth.uid() = id);

create policy "Users can update their own profile." on profiles
  for update using (auth.uid() = id);

-- Products Table
-- Modified to use TEXT id to match the hardcoded data in the app
create table products (
  id text primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  description text,
  price decimal(10,2) not null,
  image_url text,
  category text,
  stock integer default 0
);

alter table products enable row level security;

create policy "Products are viewable by everyone." on products
  for select using (true);

-- Cart Items Table
create table cart_items (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  user_id uuid references auth.users on delete cascade not null,
  product_id text references products(id) on delete cascade not null,
  quantity integer default 1 check (quantity > 0)
);

alter table cart_items enable row level security;

create policy "Users can view their own cart items." on cart_items
  for select using (auth.uid() = user_id);

create policy "Users can insert into their own cart." on cart_items
  for insert with check (auth.uid() = user_id);

create policy "Users can update their own cart items." on cart_items
  for update using (auth.uid() = user_id);

create policy "Users can delete their own cart items." on cart_items
  for delete using (auth.uid() = user_id);

-- Seed Data
insert into products (id, name, price, category, image_url, description) values
('1', 'Royal Banarasi Silk', 450.00, 'Banarasi', 'https://placehold.co/600x800/800000/D4AF37?text=Royal+Banarasi', 'A masterpiece of Varanasi, this Royal Banarasi Silk saree features intricate gold zari work on a deep maroon base. Perfect for weddings and grand celebrations.'),
('2', 'Midnight Blue Kanchipuram', 525.00, 'Kanchipuram', 'https://placehold.co/600x800/000080/C0C0C0?text=Midnight+Blue', 'Handwoven in Tamil Nadu, this Kanchipuram silk saree exudes elegance with its heavy silver zari border contrasting against the midnight blue body.'),
('3', 'Emerald Mysore Silk', 380.00, 'Mysore Silk', 'https://placehold.co/600x800/006400/D4AF37?text=Emerald+Mysore', 'Known for its soft texture and minimalist design, this Emerald Mysore Silk saree is adorned with a delicate gold border, suitable for sophisticated evening wear.');
