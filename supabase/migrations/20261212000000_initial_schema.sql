-- =============================================================================
-- new.Homm — initial schema
-- Jalankan di Supabase SQL Editor (atau `supabase db push`).
-- Keamanan ditegakkan oleh Row Level Security, BUKAN oleh frontend.
-- =============================================================================

create extension if not exists pgcrypto;

-- -----------------------------------------------------------------------------
-- Helper: updated_at otomatis
-- -----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

-- -----------------------------------------------------------------------------
-- categories
-- -----------------------------------------------------------------------------
create table if not exists public.categories (
  id            uuid primary key default gen_random_uuid(),
  name          text not null check (char_length(name) between 2 and 60),
  slug          text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  description   text,
  image_url     text,
  display_order int  not null default 0
);

-- -----------------------------------------------------------------------------
-- properties
-- -----------------------------------------------------------------------------
create table if not exists public.properties (
  id             uuid primary key default gen_random_uuid(),
  title          text not null check (char_length(title) between 3 and 150),
  slug           text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  description    text,
  property_type  text not null references public.categories(slug) on update cascade on delete restrict,
  price          bigint not null check (price >= 0),
  price_period   text not null default 'sale' check (price_period in ('sale', 'month', 'year')),
  location       text not null check (char_length(location) between 2 and 120),
  address        text,
  land_area      numeric(10,2) check (land_area is null or land_area >= 0),
  building_area  numeric(10,2) check (building_area is null or building_area >= 0),
  bedrooms       smallint check (bedrooms is null or bedrooms between 0 and 50),
  bathrooms      smallint check (bathrooms is null or bathrooms between 0 and 50),
  floors         smallint check (floors is null or floors between 0 and 200),
  facilities     jsonb not null default '[]'::jsonb check (jsonb_typeof(facilities) = 'array'),
  status         text not null default 'available' check (status in ('available', 'sold', 'rented')),
  featured       boolean not null default false,
  is_published   boolean not null default false,
  is_demo        boolean not null default false,
  rating         numeric(2,1) check (rating is null or rating between 0 and 5),
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

create index if not exists properties_published_created_idx on public.properties (is_published, created_at desc);
create index if not exists properties_type_idx     on public.properties (property_type);
create index if not exists properties_status_idx   on public.properties (status);
create index if not exists properties_price_idx    on public.properties (price);
create index if not exists properties_featured_idx on public.properties (featured) where featured;
create index if not exists properties_location_idx on public.properties (lower(location));

drop trigger if exists properties_updated_at on public.properties;
create trigger properties_updated_at before update on public.properties
  for each row execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- property_images
-- -----------------------------------------------------------------------------
create table if not exists public.property_images (
  id            uuid primary key default gen_random_uuid(),
  property_id   uuid not null references public.properties(id) on delete cascade,
  image_url     text not null,
  alt_text      text,
  display_order int  not null default 0,
  created_at    timestamptz not null default now()
);
create index if not exists property_images_property_idx on public.property_images (property_id, display_order);

-- -----------------------------------------------------------------------------
-- inquiries
-- -----------------------------------------------------------------------------
create table if not exists public.inquiries (
  id           uuid primary key default gen_random_uuid(),
  full_name    text not null check (char_length(full_name) between 2 and 100),
  email        text not null check (char_length(email) <= 254 and email ~* '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$'),
  phone        text not null check (phone ~ '^(\+62|62|0)8[1-9][0-9]{6,11}$'),
  property_id  uuid references public.properties(id) on delete set null,
  message      text not null check (char_length(message) between 10 and 2000),
  status       text not null default 'new' check (status in ('new', 'contacted', 'follow_up', 'closed')),
  admin_notes  text,
  created_at   timestamptz not null default now()
);
create index if not exists inquiries_status_created_idx on public.inquiries (status, created_at desc);
create index if not exists inquiries_property_idx on public.inquiries (property_id);

-- -----------------------------------------------------------------------------
-- newsletter_subscribers
-- -----------------------------------------------------------------------------
create table if not exists public.newsletter_subscribers (
  id          uuid primary key default gen_random_uuid(),
  email       text not null check (char_length(email) <= 254 and email ~* '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$'),
  created_at  timestamptz not null default now()
);
create unique index if not exists newsletter_email_unique on public.newsletter_subscribers (lower(email));

-- -----------------------------------------------------------------------------
-- admin_profiles
-- -----------------------------------------------------------------------------
create table if not exists public.admin_profiles (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null unique references auth.users(id) on delete cascade,
  full_name   text,
  role        text not null default 'admin' check (role in ('admin', 'editor')),
  created_at  timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- website_settings
-- -----------------------------------------------------------------------------
create table if not exists public.website_settings (
  id             uuid primary key default gen_random_uuid(),
  setting_key    text not null unique check (setting_key ~ '^[a-z0-9_]+$'),
  setting_value  jsonb not null default 'null'::jsonb,
  updated_at     timestamptz not null default now()
);
drop trigger if exists website_settings_updated_at on public.website_settings;
create trigger website_settings_updated_at before update on public.website_settings
  for each row execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- is_admin(): SECURITY DEFINER agar policy tidak rekursif ke admin_profiles
-- -----------------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql stable security definer
set search_path = public
as $$
  select exists (select 1 from public.admin_profiles where user_id = auth.uid());
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- =============================================================================
-- Hak akses Data API (project baru Supabase tidak lagi memberi grant otomatis).
-- Grant hanya membuka pintu; baris mana yang boleh dibaca/diubah tetap ditentukan RLS.
-- =============================================================================
grant usage on schema public to anon, authenticated;
grant select on public.categories, public.properties, public.property_images, public.website_settings
  to anon, authenticated;
grant insert on public.inquiries, public.newsletter_subscribers to anon, authenticated;
grant select, insert, update, delete on
  public.categories, public.properties, public.property_images, public.website_settings,
  public.inquiries, public.newsletter_subscribers
  to authenticated;
grant select on public.admin_profiles to authenticated;

-- =============================================================================
-- Row Level Security
-- =============================================================================
alter table public.categories             enable row level security;
alter table public.properties             enable row level security;
alter table public.property_images        enable row level security;
alter table public.inquiries              enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.admin_profiles         enable row level security;
alter table public.website_settings       enable row level security;

-- categories: publik baca, admin kelola
drop policy if exists "categories_public_read" on public.categories;
create policy "categories_public_read" on public.categories for select using (true);
drop policy if exists "categories_admin_all" on public.categories;
create policy "categories_admin_all" on public.categories for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- properties: publik hanya yang dipublikasikan, admin semua
drop policy if exists "properties_public_read" on public.properties;
create policy "properties_public_read" on public.properties for select
  using (is_published or public.is_admin());
drop policy if exists "properties_admin_insert" on public.properties;
create policy "properties_admin_insert" on public.properties for insert to authenticated
  with check (public.is_admin());
drop policy if exists "properties_admin_update" on public.properties;
create policy "properties_admin_update" on public.properties for update to authenticated
  using (public.is_admin()) with check (public.is_admin());
drop policy if exists "properties_admin_delete" on public.properties;
create policy "properties_admin_delete" on public.properties for delete to authenticated
  using (public.is_admin());

-- property_images: publik hanya untuk properti published
drop policy if exists "property_images_public_read" on public.property_images;
create policy "property_images_public_read" on public.property_images for select
  using (
    public.is_admin() or exists (
      select 1 from public.properties p where p.id = property_id and p.is_published
    )
  );
drop policy if exists "property_images_admin_all" on public.property_images;
create policy "property_images_admin_all" on public.property_images for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- inquiries: pengunjung HANYA boleh insert (status new, tanpa catatan admin).
-- Tidak ada policy select untuk anon → inquiry orang lain tidak dapat dibaca.
drop policy if exists "inquiries_public_insert" on public.inquiries;
create policy "inquiries_public_insert" on public.inquiries for insert to anon, authenticated
  with check (status = 'new' and admin_notes is null);
drop policy if exists "inquiries_admin_read" on public.inquiries;
create policy "inquiries_admin_read" on public.inquiries for select to authenticated
  using (public.is_admin());
drop policy if exists "inquiries_admin_update" on public.inquiries;
create policy "inquiries_admin_update" on public.inquiries for update to authenticated
  using (public.is_admin()) with check (public.is_admin());
drop policy if exists "inquiries_admin_delete" on public.inquiries;
create policy "inquiries_admin_delete" on public.inquiries for delete to authenticated
  using (public.is_admin());

-- newsletter: pengunjung hanya insert
drop policy if exists "newsletter_public_insert" on public.newsletter_subscribers;
create policy "newsletter_public_insert" on public.newsletter_subscribers for insert to anon, authenticated
  with check (true);
drop policy if exists "newsletter_admin_read" on public.newsletter_subscribers;
create policy "newsletter_admin_read" on public.newsletter_subscribers for select to authenticated
  using (public.is_admin());
drop policy if exists "newsletter_admin_delete" on public.newsletter_subscribers;
create policy "newsletter_admin_delete" on public.newsletter_subscribers for delete to authenticated
  using (public.is_admin());

-- admin_profiles: user hanya bisa membaca profilnya sendiri.
-- Penambahan admin dilakukan lewat SQL Editor (lihat DATABASE_SETUP.md).
drop policy if exists "admin_profiles_self_read" on public.admin_profiles;
create policy "admin_profiles_self_read" on public.admin_profiles for select to authenticated
  using (user_id = auth.uid());

-- website_settings: publik baca, admin kelola
drop policy if exists "settings_public_read" on public.website_settings;
create policy "settings_public_read" on public.website_settings for select using (true);
drop policy if exists "settings_admin_all" on public.website_settings;
create policy "settings_admin_all" on public.website_settings for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- =============================================================================
-- Storage: bucket foto properti & aset website
-- =============================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('property-images', 'property-images', true, 5242880,
        array['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
on conflict (id) do nothing;

drop policy if exists "property_images_bucket_read" on storage.objects;
create policy "property_images_bucket_read" on storage.objects for select
  using (bucket_id = 'property-images');
drop policy if exists "property_images_bucket_admin_insert" on storage.objects;
create policy "property_images_bucket_admin_insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'property-images' and public.is_admin());
drop policy if exists "property_images_bucket_admin_update" on storage.objects;
create policy "property_images_bucket_admin_update" on storage.objects for update to authenticated
  using (bucket_id = 'property-images' and public.is_admin());
drop policy if exists "property_images_bucket_admin_delete" on storage.objects;
create policy "property_images_bucket_admin_delete" on storage.objects for delete to authenticated
  using (bucket_id = 'property-images' and public.is_admin());
