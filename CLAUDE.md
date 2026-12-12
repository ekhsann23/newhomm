# CLAUDE.md — konteks proyek new.Homm

Website real estate new.Homm. Bahasa UI & komunikasi: **Bahasa Indonesia**.
Stack wajib (jangan diganti tanpa persetujuan pemilik): React 18 + Vite 5 + TypeScript +
Tailwind 3 + React Router 6 + Lucide + Supabase (Postgres/Auth/Storage) + **Netlify** (hosting, dipilih pemilik; Cloudflare Pages tetap didukung).
Repo: github.com/ekhsann23/newhomm (public). Netlify Free: 300 kredit/bulan, 15 kredit per production deploy — jangan push ke main tanpa perlu.
Hanya paket gratis & open-source. Jangan tambah dependency yang tidak perlu.

## Status
Phase 1–3 selesai dan live di https://newhomm.netlify.app (Supabase ref `jdqgvegnmqepypovtrgg`).
Lihat DEVELOPMENT_PROGRESS.md. Commit dokumentasi saja → pakai `[skip netlify]` di pesan commit.

## Tugas pertama di Claude Code
1. `npm install` (build Netlify sudah lolos).
2. `npm run dev`, uji semua halaman di 360/390/768/1024/1440 px: tanpa horizontal overflow,
   menu mobile, carousel, filter, Load More, form validasi, tidak ada console error.
3. Update DEVELOPMENT_PROGRESS.md.
4. ~~Phase 4 — Admin dashboard~~ (selesai, lihat ADMIN_GUIDE.md). Catatan blueprint asli: (blueprint: docs/PHASE1_DESIGN_ANALYSIS.md §6):
   `/admin/login`, ProtectedRoute (sesi Supabase **dan** baris `admin_profiles`), overview
   statistik, CRUD properti + upload foto ke bucket `property-images` (konversi WebP di browser),
   inquiry management (status new/contacted/follow_up/closed + catatan), website settings.
   Lazy-load semua route admin. Update ADMIN_GUIDE.md.

## Aturan proyek
- Semua akses Supabase lewat `src/services/*`. Keamanan = RLS di
  `supabase/migrations/`; jangan pernah pakai service_role key di frontend.
- Tanpa env Supabase, app jalan dalam mode pratinjau memakai `src/services/demoData.ts`
  (data DEMO). `demoData.ts` & `supabase/seed.sql` dihasilkan oleh `scripts/gen_demo.py` — ubah
  generatornya, bukan file hasilnya.
- Jangan mengarang info bisnis (alamat, telepon, legalitas). Data contoh wajib berlabel DEMO.
- Tidak boleh ada tombol/link dekoratif tanpa fungsi. Jangan klaim fitur selesai bila baru UI.
- Gambar saat ini placeholder SVG lokal; jangan ambil gambar dari situs lain tanpa izin.
- Jangan hapus fitur yang sudah selesai saat menambah fitur baru.
- Sebelum konteks habis: perbarui DEVELOPMENT_PROGRESS.md (file, fitur, error, langkah berikutnya).
