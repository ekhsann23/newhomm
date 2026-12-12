# new.Homm — Modern Real Estate Website

Website real estate (katalog, pencarian, detail properti, inquiry) berbasis
**React + Vite + TypeScript + Tailwind CSS**, database **Supabase**, hosting **Netlify** (Cloudflare Pages juga didukung).

> Status: Phase 1–3 selesai ditulis. Admin dashboard (Phase 4) belum dibuat.
> Lihat [DEVELOPMENT_PROGRESS.md](DEVELOPMENT_PROGRESS.md).

## Menjalankan secara lokal

Butuh Node.js 18.18+ (disarankan 20 LTS).

```bash
npm install
cp .env.example .env      # isi VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY
npm run dev               # http://localhost:5173
npm run build             # hasil di dist/ (+ sitemap.xml & robots.txt)
npm run preview
```

**Mode pratinjau:** bila `.env` belum diisi, website tetap berjalan memakai data DEMO
lokal (ada banner di atas halaman) dan formulir menampilkan pesan bahwa database belum
dikonfigurasi. Begitu env diisi, semua data diambil dari Supabase.

## Struktur

```
src/
  components/{layout,common,property,forms}   komponen reusable
  pages/{Home,Properties,PropertyDetail,About,Contact,Legal,NotFound,Admin}
  services/      satu-satunya tempat yang memanggil Supabase (+ demoData.ts)
  hooks/ context/ lib/ types/ utils/ config/ i18n/ styles/
public/images/placeholders/   ilustrasi SVG placeholder (bukan foto asli)
supabase/migrations/          skema, index, RLS, storage
supabase/seed.sql             data DEMO
scripts/                      generate-sitemap, generator demo & placeholder
docs/PHASE1_DESIGN_ANALYSIS.md
```

## Dokumentasi
- [docs/PHASE1_DESIGN_ANALYSIS.md](docs/PHASE1_DESIGN_ANALYSIS.md) — analisis desain & blueprint
- [DATABASE_SETUP.md](DATABASE_SETUP.md) — setup Supabase, migration, admin
- [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) — GitHub → Netlify (+ alternatif Cloudflare Pages) & batasan free tier
- [ADMIN_GUIDE.md](ADMIN_GUIDE.md) — panduan admin (akan dilengkapi di Phase 4)

## Konfigurasi brand
Nilai default ada di `src/config/site.ts`, dan ditimpa oleh tabel `website_settings`.
Kontak, alamat, dan sosial media sengaja kosong sampai diisi pemilik bisnis — elemen
yang kosong tidak ditampilkan (tidak ada tombol/link mati).

## Gambar
- Foto dekoratif (hero, features, contact, about) & gambar kategori: foto **gratis Unsplash**
  (Unsplash License — boleh komersial, atribusi tidak wajib; kredit kecil ada di footer).
  Daftar ID ada di `src/config/images.ts` dan `scripts/gen_demo.py`. Jangan pakai foto Unsplash+.
- Foto properti **DEMO** juga foto Unsplash dan diberi alt text "bukan foto properti ini".
- **Listing asli wajib memakai foto properti itu sendiri**, diunggah lewat dashboard admin.
- Placeholder SVG di `public/images/placeholders/` tetap dipakai sebagai cadangan.
