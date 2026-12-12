# new.Homm — Phase 1: Design Analysis & Blueprint

Dokumen ini adalah hasil analisis gambar referensi UI new.Homm dan rencana teknis
untuk seluruh fase pengembangan.

---

## 1. Analisis visual desain

### Karakter umum
- Layout dua kolom yang lega dengan banyak white space, grid lebar ±1140px.
- Kontras tipografi: **headline hero memakai sans-serif tebal** ("Find Your Dream Home"),
  sedangkan **judul section memakai serif bergaya editorial** (Playfair-like:
  "Modern Building & Stylish Interiors", "Explore new.Homm Features").
- Foto properti adalah elemen visual utama; dekorasi hampir tidak ada.
- Aksen warna tunggal: coral red untuk CTA, ikon fitur, titik pada logo, ikon sosial.
- Rating memakai bintang emas/oranye.

### Komponen yang teridentifikasi (urut dari atas)
| # | Komponen | Detail dari referensi | Catatan peningkatan |
|---|----------|----------------------|---------------------|
| 1 | Header | Logo `new.Homm` kiri, menu teks kecil (Home, Services, Features, Contact), tombol coral "Get Started" | Tambah Properties & About Us, sticky + blur, active state, drawer mobile |
| 2 | Hero | Panel kiri abu-abu muda berisi headline + subjudul + search bar putih melayang dengan tombol coral; panel kanan foto rumah hitam-putih dengan sudut kiri-bawah membulat besar | Search bar ditambah pilihan jenis properti, berfungsi ke `/properties` |
| 3 | Modern Building & Stylish Interiors | Judul serif 2 baris, deskripsi, link "Learn More →" kanan; 2 card besar bernomor **01 / 02** (badge putih menempel kanan atas), info card putih menumpuk di kanan-bawah foto (nama, negara, bintang) | Data dari properti `featured`, tombol View Details |
| 4 | Explore Features | Foto gedung besar kiri; daftar fitur kanan dengan ikon kotak berlatar pink muda + judul + deskripsi | 6 fitur, teks jujur (fitur yang belum ada diberi label "Segera") |
| 5 | Choose Your Type | Satu item ikon + judul (terpotong di referensi) | Dibangun ulang menjadi grid 5 kategori bergambar + jumlah listing |
| 6 | Choose your perfect home | Judul serif, tombol prev/next bulat gelap di kanan, 3 card: foto, nama, lokasi kecil + pin, harga besar "/Month", bintang | Carousel scroll-snap, data dari DB, badge status & jenis |
| 7 | Contact Us | Form kiri (Name, Email, Message) input bergaris tipis, tombol coral full-width; foto rumah kayu kanan | Tambah Phone & Interested Property, validasi, simpan ke DB |
| 8 | Footer | Latar pink lembut, logo, deskripsi, ikon sosial bulat coral, kolom Company, Support, "Stay up to date" (input email + ikon kirim), copyright di tengah | Link nyata ke halaman, newsletter tersimpan ke DB |

### Warna (hasil sampling referensi)
Coral pada tombol referensi ±`#F9474E`; prompt menyebut `#F04450`. Dipakai **`#F04450`**
(sedikit lebih dalam → kontras teks putih lebih baik, rasio ±3.9:1 untuk teks tebal/besar).

---

## 2. Sitemap

```
/                      Homepage
  /#features           (anchor) Explore Features
  /#types              (anchor) Choose Your Type
  /#contact            (anchor) Contact section
/properties            Katalog + search + filter (?q=&type=&status=&min=&max=&sort=)
/properties/:slug      Detail properti
/about                 Tentang kami (/about#services = keunggulan layanan)
/contact               Kontak
/help                  Help Center (konten placeholder)
/privacy               Privacy Policy (placeholder, wajib dikonfirmasi)
/terms                 Terms & Conditions (placeholder, wajib dikonfirmasi)
/admin/login           Login admin                      (Phase 4)
/admin                 Overview statistik               (Phase 4, protected)
/admin/properties      CRUD properti                    (Phase 4, protected)
/admin/inquiries       Manajemen inquiry                (Phase 4, protected)
/admin/settings        Website settings                 (Phase 4, protected)
*                      404
```

Navigasi utama: Home · Services (`/about#services`) · Properties · Features (`/#features`)
· About Us · Contact · **Get Started** (→ `/properties`).

---

## 3. Struktur setiap halaman (wireframe teks)

**Homepage (mobile → desktop)**
```
[Header: logo | menu (drawer di mobile) | Get Started]
[Hero: headline + subjudul + SearchBar(q, jenis, Search) | foto (atas di mobile)]
[Modern Building: judul + deskripsi + Learn More | 2 card bernomor 01/02]
[Features: foto | 6 fitur ikon]   ← stack di mobile
[Choose Your Type: 5 kartu kategori (scroll horizontal di mobile)]
[Choose your perfect home: judul + prev/next | carousel card]
[Contact: form | foto]            ← foto disembunyikan di mobile kecil
[Footer pink]
```

**/properties**: judul + jumlah hasil → bar filter (search, jenis, status, harga min/max,
sort; di mobile jadi panel lipat) → grid card (1/2/3 kolom) → Load More → empty state.

**/properties/:slug**: breadcrumb → galeri (foto utama + thumbnail) → judul, lokasi, harga,
badge status/jenis/DEMO → spesifikasi (LT, LB, KT, KM, lantai) → deskripsi → fasilitas →
kartu agen sticky (Hubungi Agen = telepon, WhatsApp, Request Information = scroll ke form
inquiry dengan properti terpilih) → Related properties.

**/about**: profil brand, visi & misi, keunggulan layanan (`#services`), info perusahaan —
semua diberi label "Konten sementara — perlu dikonfirmasi".

**/contact**: form inquiry + kartu kontak dari settings (email, telepon, WhatsApp,
alamat hanya jika diisi, sosial media hanya yang diisi).

---

## 4. Design system

| Token | Nilai |
|-------|-------|
| `brand` (primary) | `#F04450` · hover `#D9363F` · soft `#FFE8E9` |
| `ink` (teks utama) | `#222222` |
| `muted` (teks sekunder) | `#858585` |
| `surface` | `#FFFFFF` · `#F5F5F5` (secondary) |
| `blush` (footer) | `#FFF3F3` |
| `gold` (rating) | `#F5A623` |
| Font heading | Playfair Display 600/700 (section), hero memakai Inter 700 seperti referensi |
| Font body / nav | Inter 400/500/600 |
| Skala tipe | 12 · 14 · 16 · 18 · 20 · 24 · 30 · 36 · 48 · 56 (clamp di hero) |
| Spacing | basis 4px; section `py-16 md:py-24`; container `max-w-6xl px-5 md:px-8` |
| Radius | input/tombol 6px; card 12px; hero image 0 0 0 96px (khas referensi) |
| Shadow | `0 10px 30px -12px rgba(34,34,34,.18)` (search bar & card hover) |
| Animasi | fade-up 500ms saat muncul, hover zoom foto 1.04, transisi 200ms |
| Target sentuh | minimal 44×44px |

Komponen reusable: `Button`, `SectionHeading`, `Stars`, `Badge`, `PropertyCard`,
`FeaturedCard`, `CategoryCard`, `SearchBar`, `FormField`, `InquiryForm`, `NewsletterForm`,
`PropertyGallery`, `Seo`, `Spinner`, `EmptyState`.

---

## 5. Blueprint database (Supabase / PostgreSQL)

```
categories (id, name, slug UNIQUE, description, image_url, display_order)
     ▲ slug
     │ FK properties.property_type → categories.slug (ON UPDATE CASCADE)
properties (id, title, slug UNIQUE, description, property_type, price, price_period
            [sale|month|year], location, address, land_area, building_area, bedrooms,
            bathrooms, floors, facilities JSONB[], status [available|sold|rented],
            featured, is_published, is_demo, rating 0–5, created_at, updated_at)
     │ 1..n
property_images (id, property_id FK CASCADE, image_url, alt_text, display_order, created_at)

inquiries (id, full_name, email, phone, property_id FK SET NULL, message,
           status [new|contacted|follow_up|closed], admin_notes, created_at)
newsletter_subscribers (id, email UNIQUE (case-insensitive), created_at)
admin_profiles (id, user_id FK auth.users UNIQUE, full_name, role [admin|editor], created_at)
website_settings (id, setting_key UNIQUE, setting_value JSONB, updated_at)
```

Tambahan di luar daftar prompt (diperlukan untuk aturan keamanan & konten):
`is_published` (pengunjung hanya membaca yang dipublikasikan), `is_demo` (label DEMO),
`rating`, `categories.display_order`.

**RLS ringkas**
| Tabel | anon/publik | admin (`is_admin()`) |
|-------|-------------|----------------------|
| properties | SELECT jika `is_published` | semua |
| property_images | SELECT jika properti induk published | semua |
| categories, website_settings | SELECT | semua |
| inquiries | INSERT saja (status harus `new`, tanpa catatan admin) | SELECT/UPDATE/DELETE |
| newsletter_subscribers | INSERT saja | SELECT/DELETE |
| admin_profiles | — | SELECT miliknya; kelola via SQL |
| storage `property-images` | baca publik | upload/hapus |

---

## 6. Blueprint admin dashboard (Phase 4)

- **Auth**: Supabase email+password, session dari `onAuthStateChange`, `ProtectedRoute`
  yang memeriksa sesi **dan** baris `admin_profiles` (bukan sekadar login).
- **Overview**: 6 kartu statistik (count query `head: true`), 5 inquiry terbaru.
- **Properties**: tabel + search; form tambah/edit (semua field, fasilitas sebagai tag,
  toggle featured/published), upload multi-foto ke Storage, urutan foto, hapus.
- **Inquiries**: daftar + filter status, panel detail, ubah status, catatan admin, hapus.
- **Settings**: brand name, logo (upload), headline & subheadline hero, deskripsi footer,
  WhatsApp, email, telepon, alamat, sosial media.

---

## 7. Arsitektur teknis

```
Browser (React SPA, Vite build, Cloudflare Pages)
  ├─ React Router (routes publik + /admin lazy-loaded)
  ├─ SettingsContext (website_settings → brand, kontak, hero)
  ├─ services/* (satu-satunya tempat yang memanggil Supabase)
  │     └─ demo adapter: dipakai HANYA jika env Supabase belum diisi,
  │        semua data berlabel DEMO, form menolak dengan pesan jelas
  └─ hooks/useSeo (title, meta, OG, canonical, JSON-LD)
Supabase
  ├─ PostgreSQL + RLS (keamanan utama)
  ├─ Auth (admin)
  └─ Storage bucket property-images (publik baca, admin tulis)
```
Hanya `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` yang masuk frontend.
`service_role` tidak pernah dipakai di repo ini.

---

## 8. Rencana implementasi

| Phase | Isi | Status |
|-------|-----|--------|
| 1 | Analisis & blueprint (dokumen ini) | ✅ |
| 2 | Setup Vite/React/TS/Tailwind, routing, layout, semua halaman publik, SEO dasar | ✅ kode ditulis (perlu `npm install` + uji di mesin dengan internet) |
| 3 | Migration SQL, RLS, storage, seed DEMO, koneksi service layer | ✅ ditulis, perlu dijalankan di Supabase |
| 4 | Admin: login, protected route, CRUD, upload, inquiry, settings | ⏳ berikutnya |
| 5 | Testing (navigasi, form, RLS, responsif 360–1440, Lighthouse) | ⏳ |
| 6 | Deployment Cloudflare Pages + panduan | 📄 panduan ditulis, eksekusi oleh pemilik akun |
