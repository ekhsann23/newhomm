-- Seed data DEMO untuk new.Homm. Semua properti berlabel DEMO dan BUKAN properti nyata.
-- Aman dijalankan ulang (ON CONFLICT DO NOTHING).

insert into public.categories (id, name, slug, description, image_url, display_order) values
  ('00000000-0000-4000-9000-000000000001', 'House', 'house', 'Rumah tapak untuk keluarga, dari rumah minimalis hingga hunian premium.', '/images/placeholders/house-modern.svg', 1),
  ('00000000-0000-4000-9000-000000000002', 'Apartment', 'apartment', 'Unit apartemen praktis di pusat kota.', '/images/placeholders/apartment.svg', 2),
  ('00000000-0000-4000-9000-000000000003', 'Villa', 'villa', 'Villa untuk hunian maupun investasi sewa.', '/images/placeholders/villa.svg', 3),
  ('00000000-0000-4000-9000-000000000004', 'Land', 'land', 'Kavling tanah siap bangun.', '/images/placeholders/land.svg', 4),
  ('00000000-0000-4000-9000-000000000005', 'Commercial Property', 'commercial', 'Ruko, kantor, dan ruang usaha.', '/images/placeholders/commercial.svg', 5)
on conflict (slug) do nothing;

insert into public.properties (id, title, slug, description, property_type, price, price_period, location, address, land_area, building_area, bedrooms, bathrooms, floors, facilities, status, featured, is_published, is_demo, rating, created_at, updated_at) values
  ('00000000-0000-4000-8000-000000000001', 'Oscanada Residence (DEMO)', 'oscanada-residence-demo', '[DEMO] Data contoh untuk pengembangan — bukan properti nyata dan tidak untuk dijual/disewakan. Oscanada Residence adalah contoh listing house di area Jakarta Selatan untuk menampilkan tata letak halaman detail. Ganti atau hapus data ini melalui dashboard admin.', 'house', 3250000000, 'sale', 'Jakarta Selatan', 'Alamat demo — bukan properti nyata', 180, 220, 4, 3, 2, '["Carport 2 mobil", "Taman belakang", "Dapur bersih & kotor", "Keamanan 24 jam"]'::jsonb, 'available', true, true, true, 4.8, now() - interval '2 days', now() - interval '2 days'),
  ('00000000-0000-4000-8000-000000000002', 'Pullman Loft (DEMO)', 'pullman-loft-demo', '[DEMO] Data contoh untuk pengembangan — bukan properti nyata dan tidak untuk dijual/disewakan. Pullman Loft adalah contoh listing apartment di area Jakarta Pusat untuk menampilkan tata letak halaman detail. Ganti atau hapus data ini melalui dashboard admin.', 'apartment', 12500000, 'month', 'Jakarta Pusat', 'Alamat demo — bukan properti nyata', null, 56, 1, 1, 1, '["Kolam renang", "Gym", "Akses kartu", "Furnished"]'::jsonb, 'available', false, true, true, 4.5, now() - interval '4 days', now() - interval '4 days'),
  ('00000000-0000-4000-8000-000000000003', 'Holiday Villa Canggu (DEMO)', 'holiday-villa-canggu-demo', '[DEMO] Data contoh untuk pengembangan — bukan properti nyata dan tidak untuk dijual/disewakan. Holiday Villa Canggu adalah contoh listing villa di area Badung, Bali untuk menampilkan tata letak halaman detail. Ganti atau hapus data ini melalui dashboard admin.', 'villa', 45000000, 'month', 'Badung, Bali', 'Alamat demo — bukan properti nyata', 300, 210, 3, 3, 2, '["Private pool", "Taman tropis", "Furnished", "Dekat pantai"]'::jsonb, 'available', true, true, true, 5, now() - interval '1 days', now() - interval '1 days'),
  ('00000000-0000-4000-8000-000000000004', 'Venice Townhouse (DEMO)', 'venice-townhouse-demo', '[DEMO] Data contoh untuk pengembangan — bukan properti nyata dan tidak untuk dijual/disewakan. Venice Townhouse adalah contoh listing house di area Tangerang Selatan untuk menampilkan tata letak halaman detail. Ganti atau hapus data ini melalui dashboard admin.', 'house', 1850000000, 'sale', 'Tangerang Selatan', 'Alamat demo — bukan properti nyata', 120, 150, 3, 2, 2, '["One gate system", "Taman", "Carport"]'::jsonb, 'available', true, true, true, 4.6, now() - interval '6 days', now() - interval '6 days'),
  ('00000000-0000-4000-8000-000000000005', 'Grizzly Cottage (DEMO)', 'grizzly-cottage-demo', '[DEMO] Data contoh untuk pengembangan — bukan properti nyata dan tidak untuk dijual/disewakan. Grizzly Cottage adalah contoh listing house di area Bandung untuk menampilkan tata letak halaman detail. Ganti atau hapus data ini melalui dashboard admin.', 'house', 2100000000, 'sale', 'Bandung', 'Alamat demo — bukan properti nyata', 250, 190, 4, 3, 2, '["Teras luas", "Udara sejuk", "Carport", "Halaman depan"]'::jsonb, 'sold', true, true, true, 4.7, now() - interval '9 days', now() - interval '9 days'),
  ('00000000-0000-4000-8000-000000000006', 'Kavling Hijau Sentul (DEMO)', 'kavling-hijau-sentul-demo', '[DEMO] Data contoh untuk pengembangan — bukan properti nyata dan tidak untuk dijual/disewakan. Kavling Hijau Sentul adalah contoh listing land di area Bogor untuk menampilkan tata letak halaman detail. Ganti atau hapus data ini melalui dashboard admin.', 'land', 950000000, 'sale', 'Bogor', 'Alamat demo — bukan properti nyata', 400, null, null, null, null, '["SHM (perlu verifikasi)", "Akses jalan 6 m", "Lingkungan hijau"]'::jsonb, 'available', false, true, true, null, now() - interval '12 days', now() - interval '12 days'),
  ('00000000-0000-4000-8000-000000000007', 'Ruko Niaga Darmo (DEMO)', 'ruko-niaga-darmo-demo', '[DEMO] Data contoh untuk pengembangan — bukan properti nyata dan tidak untuk dijual/disewakan. Ruko Niaga Darmo adalah contoh listing commercial property di area Surabaya untuk menampilkan tata letak halaman detail. Ganti atau hapus data ini melalui dashboard admin.', 'commercial', 180000000, 'year', 'Surabaya', 'Alamat demo — bukan properti nyata', 90, 240, null, 2, 3, '["Area parkir", "Pinggir jalan utama", "Listrik 11.000 VA"]'::jsonb, 'rented', false, true, true, 4.2, now() - interval '15 days', now() - interval '15 days'),
  ('00000000-0000-4000-8000-000000000008', 'Skyline Suites (DEMO)', 'skyline-suites-demo', '[DEMO] Data contoh untuk pengembangan — bukan properti nyata dan tidak untuk dijual/disewakan. Skyline Suites adalah contoh listing apartment di area Surabaya untuk menampilkan tata letak halaman detail. Ganti atau hapus data ini melalui dashboard admin.', 'apartment', 1250000000, 'sale', 'Surabaya', 'Alamat demo — bukan properti nyata', null, 72, 2, 1, 1, '["City view", "Kolam renang", "Lobby 24 jam"]'::jsonb, 'available', false, true, true, 4.4, now() - interval '18 days', now() - interval '18 days'),
  ('00000000-0000-4000-8000-000000000009', 'Rumah Kayu Batu (DEMO)', 'rumah-kayu-batu-demo', '[DEMO] Data contoh untuk pengembangan — bukan properti nyata dan tidak untuk dijual/disewakan. Rumah Kayu Batu adalah contoh listing house di area Batu, Jawa Timur untuk menampilkan tata letak halaman detail. Ganti atau hapus data ini melalui dashboard admin.', 'house', 1400000000, 'sale', 'Batu, Jawa Timur', 'Alamat demo — bukan properti nyata', 200, 140, 3, 2, 2, '["Pemandangan gunung", "Balkon", "Taman"]'::jsonb, 'available', false, true, true, 4.9, now() - interval '21 days', now() - interval '21 days')
on conflict (slug) do nothing;

insert into public.property_images (id, property_id, image_url, alt_text, display_order) values
  ('00000000-0000-4000-a000-000001000000', '00000000-0000-4000-8000-000000000001', '/images/placeholders/house-modern.svg', 'Ilustrasi placeholder Oscanada Residence (DEMO)', 0),
  ('00000000-0000-4000-a000-000001000001', '00000000-0000-4000-8000-000000000001', '/images/placeholders/interior.svg', 'Ilustrasi placeholder Oscanada Residence (DEMO)', 1),
  ('00000000-0000-4000-a000-000002000000', '00000000-0000-4000-8000-000000000002', '/images/placeholders/apartment.svg', 'Ilustrasi placeholder Pullman Loft (DEMO)', 0),
  ('00000000-0000-4000-a000-000002000001', '00000000-0000-4000-8000-000000000002', '/images/placeholders/interior.svg', 'Ilustrasi placeholder Pullman Loft (DEMO)', 1),
  ('00000000-0000-4000-a000-000003000000', '00000000-0000-4000-8000-000000000003', '/images/placeholders/villa.svg', 'Ilustrasi placeholder Holiday Villa Canggu (DEMO)', 0),
  ('00000000-0000-4000-a000-000003000001', '00000000-0000-4000-8000-000000000003', '/images/placeholders/interior.svg', 'Ilustrasi placeholder Holiday Villa Canggu (DEMO)', 1),
  ('00000000-0000-4000-a000-000004000000', '00000000-0000-4000-8000-000000000004', '/images/placeholders/interior.svg', 'Ilustrasi placeholder Venice Townhouse (DEMO)', 0),
  ('00000000-0000-4000-a000-000004000001', '00000000-0000-4000-8000-000000000004', '/images/placeholders/house-modern.svg', 'Ilustrasi placeholder Venice Townhouse (DEMO)', 1),
  ('00000000-0000-4000-a000-000005000000', '00000000-0000-4000-8000-000000000005', '/images/placeholders/porch.svg', 'Ilustrasi placeholder Grizzly Cottage (DEMO)', 0),
  ('00000000-0000-4000-a000-000005000001', '00000000-0000-4000-8000-000000000005', '/images/placeholders/house-wood.svg', 'Ilustrasi placeholder Grizzly Cottage (DEMO)', 1),
  ('00000000-0000-4000-a000-000006000000', '00000000-0000-4000-8000-000000000006', '/images/placeholders/land.svg', 'Ilustrasi placeholder Kavling Hijau Sentul (DEMO)', 0),
  ('00000000-0000-4000-a000-000007000000', '00000000-0000-4000-8000-000000000007', '/images/placeholders/commercial.svg', 'Ilustrasi placeholder Ruko Niaga Darmo (DEMO)', 0),
  ('00000000-0000-4000-a000-000008000000', '00000000-0000-4000-8000-000000000008', '/images/placeholders/apartment.svg', 'Ilustrasi placeholder Skyline Suites (DEMO)', 0),
  ('00000000-0000-4000-a000-000009000000', '00000000-0000-4000-8000-000000000009', '/images/placeholders/house-wood.svg', 'Ilustrasi placeholder Rumah Kayu Batu (DEMO)', 0),
  ('00000000-0000-4000-a000-000009000001', '00000000-0000-4000-8000-000000000009', '/images/placeholders/porch.svg', 'Ilustrasi placeholder Rumah Kayu Batu (DEMO)', 1)
on conflict (id) do nothing;

-- Pengaturan website. Kontak sengaja kosong: isi lewat dashboard admin.
insert into public.website_settings (setting_key, setting_value) values
  ('brand_name', '"new.Homm"'::jsonb),
  ('logo_url', 'null'::jsonb),
  ('hero_headline', '"Find Your Dream Home"'::jsonb),
  ('hero_subheadline', '"Temukan hunian impian Anda dengan pilihan properti terbaik, lokasi strategis, dan informasi yang transparan."'::jsonb),
  ('brand_description', '"Platform pencarian dan promosi properti modern untuk membantu Anda menemukan rumah, apartemen, dan properti yang sesuai kebutuhan."'::jsonb),
  ('whatsapp_number', '""'::jsonb),
  ('contact_email', '""'::jsonb),
  ('contact_phone', '""'::jsonb),
  ('office_address', '""'::jsonb),
  ('social_links', '{}'::jsonb),
  ('footer_note', '""'::jsonb)
on conflict (setting_key) do nothing;
