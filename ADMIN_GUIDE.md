# Admin Guide

> Dashboard admin (`/admin`) dibangun di **Phase 4** dan belum tersedia di versi ini.

Sampai Phase 4 selesai, data dapat dikelola langsung dari **Supabase → Table Editor**:
- **properties** — tambah/ubah listing. Set `is_published = true` agar tampil, `featured = true`
  agar muncul di section "Modern Building & Stylish Interiors".
- **property_images** — URL foto per properti, `display_order` 0 = foto utama.
- **inquiries** — pesan dari formulir; ubah `status` (new/contacted/follow_up/closed) dan `admin_notes`.
- **website_settings** — `whatsapp_number`, `contact_email`, `contact_phone`, `office_address`,
  `social_links` (JSON, mis. `{"instagram":"https://instagram.com/akun"}`), `hero_headline`, dll.

Rencana fitur Phase 4: login Supabase Auth, protected routes, statistik, CRUD properti +
upload foto, manajemen inquiry, dan halaman pengaturan website.
