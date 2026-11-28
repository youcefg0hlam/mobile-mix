-- Mobile Mix — Supabase free-tier schema, RLS and Storage policies.
-- Run once in the Supabase SQL editor.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  role text not null default 'client' check (role in ('client','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('phone','accessory')),
  brand text not null default '',
  item_condition text check (item_condition in ('new','used')),
  storage int not null default 0,
  price int not null check (price >= 0),
  battery int not null default 0,
  warranty int not null default 0,
  color text not null default '#a9c0dd',
  name jsonb not null default '{"en":"","ar":""}'::jsonb,
  note jsonb not null default '{"en":"","ar":""}'::jsonb,
  specs jsonb not null default '[]'::jsonb,
  photos text[] not null default '{}',
  ai_assisted boolean not null default false,
  ai_model text not null default '',
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email) values (new.id, new.email)
  on conflict (id) do nothing;
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

alter table public.profiles enable row level security;
alter table public.products enable row level security;

-- Table privileges are required before RLS policies can be used via the API.
grant usage on schema public to anon, authenticated;
grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;
grant select on public.profiles to authenticated;

drop policy if exists "profile self read" on public.profiles;
create policy "profile self read" on public.profiles for select
using (id = auth.uid());

drop policy if exists "public read active products" on public.products;
create policy "public read active products" on public.products for select
using (active);

drop policy if exists "admin read all products" on public.products;
create policy "admin read all products" on public.products for select
using (public.is_admin());

drop policy if exists "admin insert products" on public.products;
create policy "admin insert products" on public.products for insert
with check (public.is_admin());

drop policy if exists "admin update products" on public.products;
create policy "admin update products" on public.products for update
using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admin delete products" on public.products;
create policy "admin delete products" on public.products for delete
using (public.is_admin());

do $$
begin
  alter publication supabase_realtime add table public.products;
exception
  when duplicate_object then null;
end $$;

insert into storage.buckets (id, name, public)
values ('product-photos', 'product-photos', true)
on conflict (id) do nothing;

drop policy if exists "public read product photos" on storage.objects;
create policy "public read product photos" on storage.objects for select
using (bucket_id = 'product-photos');

drop policy if exists "admin upload product photos" on storage.objects;
create policy "admin upload product photos" on storage.objects for insert
with check (bucket_id = 'product-photos' and public.is_admin());

drop policy if exists "admin delete product photos" on storage.objects;
create policy "admin delete product photos" on storage.objects for delete
using (bucket_id = 'product-photos' and public.is_admin());

-- After creating your admin user in Authentication -> Users, run:
-- update public.profiles set role = 'admin' where email = 'your-email@example.com';
