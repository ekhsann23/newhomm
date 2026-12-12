# Development Progress — new.Homm

_Terakhir diperbarui: 12 Desember 2026_

## Selesai
| Phase | Item | Catatan |
|---|---|---|
| 1 | Analisis desain, sitemap, wireframe, design system, blueprint DB/admin, arsitektur | `docs/PHASE1_DESIGN_ANALYSIS.md` |
| 2 | Setup Vite + React 18 + TS + Tailwind 3 + React Router 6 + Lucide | `package.json`, config |
| 2 | Layout: header sticky + active state + menu mobile, footer + newsletter | `components/layout` |
| 2 | Home: hero + search, Modern Building (01/02), Features, carousel katalog, Choose Your Type, Contact | `pages/Home` |
| 2 | `/properties`: search, filter jenis/status/harga min-max, sort, Load More, state di URL | |
| 2 | `/properties/:slug`: galeri, spesifikasi, fasilitas, agen, WhatsApp, Request Information, related | |
| 2 | `/about`, `/contact`, `/help`, `/privacy`, `/terms` (placeholder ditandai), 404 | |
| 2 | SEO: title/meta/OG/canonical per halaman, JSON-LD (WebSite, RealEstateListing, Breadcrumb), sitemap, robots | |
| 3 | Migration: 7 tabel, FK, index, constraint, RLS, storage bucket | `supabase/migrations` |
| 3 | Seed DEMO (9 properti, 5 kategori, settings) | `supabase/seed.sql` |
| 3 | Service layer terhubung Supabase + mode pratinjau DEMO bila env kosong | `src/services` |
| 4 (sebagian) | Contact form → `inquiries`, newsletter → `newsletter_subscribers`, WhatsApp link | validasi + honeypot |

## Infrastruktur (12 Des 2026)
- GitHub: github.com/ekhsann23/newhomm (public), branch `main`.
- Supabase: project `newhomm` (ref `jdqgvegnmqepypovtrgg`, Singapore, Free) di organisasi
  `kamtu-halal-tour`. Migration + seed sudah dijalankan. Uji RLS dengan anon key lolos: baca
  9 properti/5 kategori/15 foto/11 settings; insert inquiry OK; baca inquiry, insert dengan
  status palsu, dan update properti tanpa login → ditolak.
- Catatan: project Supabase baru tidak memberi grant Data API otomatis → migration kini berisi
  `GRANT` eksplisit (RLS tetap penentu baris).
- Hosting: Netlify — **https://newhomm.netlify.app** (deploy otomatis dari `main`).
  Env: VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY, VITE_SITE_URL.
  Commit yang hanya dokumentasi: tambahkan `[skip netlify]` di pesan commit agar tidak memicu deploy.

## Hasil uji situs live (12 Des 2026)
- Build Netlify pertama sukses (23 detik), sitemap memuat slug properti dari Supabase.
- Tanpa console error; data dari Supabase (bukan mode pratinjau).
- Search `?q=bali` → 1 hasil; filter house+available+harga naik → 3 hasil urut benar.
- Akses langsung `/properties/grizzly-cottage-demo` OK (redirect SPA), title/canonical/JSON-LD benar, related tampil.
- 360 px: tidak ada horizontal overflow (home, contact). Validasi form kontak menampilkan 4 pesan error.
- WhatsApp & telepon tersembunyi karena belum diisi di website_settings (sesuai desain).

## Phase 4 — Admin dashboard (12 Des 2026)
- Route lazy-load: `/admin/login`, `/admin` (overview), `/admin/properties`, `/admin/properties/new`,
  `/admin/properties/:id`, `/admin/inquiries`, `/admin/settings`.
- `AuthContext` (sesi Supabase) + `ProtectedRoute` (sesi **dan** baris `admin_profiles`).
- `services/admin.ts`: statistik, CRUD properti, upload/urut/hapus foto (WebP di browser,
  `utils/imageCompress.ts`), inquiry (status, catatan, hapus), upsert website_settings, upload logo.
- Build Netlify sukses (main@b340dc9). Uji live: `/admin/inquiries` tanpa login → dialihkan ke
  `/admin/login`, meta robots noindex, tanpa console error. Admin `hardian.azmi91@gmail.com` terdaftar; signup publik dimatikan.
- Uji end-to-end (live): login → overview (9/7/1/1/0/0 benar) → kirim inquiry dari halaman detail →
  muncul di admin → ubah status Follow Up + catatan tersimpan → buat properti draft (slug otomatis) →
  draft 404 di halaman publik → simpan pengaturan. Data uji dihapus.
- Bug ditemukan & diperbaiki: simpan pengaturan gagal karena `logo_url` NULL melanggar NOT NULL →
  migration `20261212010000_settings_nullable.sql` (sudah dijalankan di Supabase).
- Belum diuji otomatis: upload foto & logo (perlu memilih file manual), hapus properti/foto/inquiry
  dari UI (memakai dialog konfirmasi browser).
- File baru: `src/components/admin/*`, `src/pages/Admin/*`, `src/context/AuthContext.tsx`,
  `src/services/{auth,admin}.ts`, `src/utils/imageCompress.ts`.

## Foto Unsplash (12 Des 2026)
- Placeholder SVG diganti foto gratis Unsplash (dipilih manual, tanpa render 3D/Unsplash+):
  hero, features, contact, about (`src/config/images.ts`), 5 kategori & 16 foto properti DEMO
  (DB + `scripts/gen_demo.py` → demoData.ts/seed.sql).
- `utils/image.ts → imgUrl/imgSrcSet`: ukuran sesuai tampilan via parameter CDN Unsplash (auto=format).
- Kredit "Foto ilustrasi: Unsplash" di footer.

## Belum diverifikasi (penting)
- Belum diuji: 390/768/1024/1440 px secara visual menyeluruh, kirim form sukses dari UI,
  newsletter dari UI, Lighthouse.

## Berikutnya
1. Lengkapi uji responsif & Lighthouse.
2. Buat akun admin (lihat ADMIN_GUIDE.md) lalu uji seluruh alur admin end-to-end.
3. Phase 5 — pengujian RLS dengan akun anon & admin, Lighthouse, mobile browser.
4. Phase 6 — deploy Cloudflare Pages.

## Keputusan desain
- Coral `#F04450` (prompt) dipakai, bukan `#F9474E` (sampling referensi), demi kontras.
- Hero memakai sans-serif tebal seperti referensi; judul section memakai Playfair Display.
- Kolom tambahan di `properties`: `is_published`, `is_demo`, `rating`.
- Fitur "Integrated Payments" & "Verified Property" diberi label **Segera** karena belum ada.
- Gambar: ilustrasi SVG placeholder lokal (legal), diganti foto asli via admin.

## Error yang belum selesai
- Tidak ada yang diketahui; belum ada build nyata (lihat di atas).
