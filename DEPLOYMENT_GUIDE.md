# Deployment Guide — GitHub + Supabase + Netlify (semua free tier)

> Hosting utama: **Netlify** (dipilih pemilik proyek). Panduan Cloudflare Pages tetap
> disimpan di bagian bawah sebagai alternatif.

## A. Netlify (utama)
1. Login di https://app.netlify.com dengan akun GitHub.
2. **Add new project → Import an existing project → GitHub** → pilih `ekhsann23/newhomm`.
3. Build settings terbaca otomatis dari `netlify.toml` (`npm run build`, publish `dist`, Node 20).
4. **Environment variables**: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`,
   `VITE_SITE_URL` (= URL `https://<nama>.netlify.app`).
5. **Deploy**. `public/_redirects` membuat route SPA tidak 404; `public/_headers` menambah header keamanan.

### Batasan Netlify Free (plan berbasis kredit, dicek Desember 2026)
- 300 kredit/bulan, **batas keras** — tidak ada tagihan; bila habis, situs disuspend sampai bulan berikutnya.
- Setiap **production deploy = 15 kredit** (≈ maks. 20 deploy/bulan bila tidak ada pemakaian lain).
  Hindari push kecil-kecil ke `main`; kumpulkan perubahan, atau kerjakan di branch lain (deploy preview gratis).
- Bandwidth dihitung per GB dan web request per 10.000 request — keduanya memotong kredit yang sama.
- Bila trafik naik, Cloudflare Pages (bandwidth tanpa batas, 500 build/bulan) adalah alternatif gratis.

---

## B. Alternatif: Cloudflare Pages

## 1. Akun GitHub
Daftar di https://github.com (gratis).

## 2. Buat repository
**New repository** → nama `newhomm` → **Private** (disarankan) → jangan centang README.

## 3. Upload source code
Di folder project:
```bash
git init
git add .
git commit -m "new.Homm: phase 1-3"
git branch -M main
git remote add origin https://github.com/USERNAME/newhomm.git
git push -u origin main
```
`.env` sudah ada di `.gitignore` — pastikan tidak ikut ter-upload.

## 4–5. Akun & database Supabase
Ikuti [DATABASE_SETUP.md](DATABASE_SETUP.md).

## 6. Environment variables
Siapkan tiga nilai:
| Nama | Isi |
|---|---|
| `VITE_SUPABASE_URL` | Project URL Supabase |
| `VITE_SUPABASE_ANON_KEY` | anon public key |
| `VITE_SITE_URL` | `https://<nama-project>.pages.dev` (atau domain Anda nanti) |
| `NODE_VERSION` | `20` |

## 7. Hubungkan GitHub ke Cloudflare Pages
1. Daftar di https://dash.cloudflare.com (gratis).
2. **Workers & Pages → Create → Pages → Connect to Git** → izinkan akses ke repo `newhomm`.
3. Build settings:
   - Framework preset: **Vite** (atau *None*)
   - Build command: `npm run build`
   - Build output directory: `dist`
4. **Environment variables** → tambahkan variabel di langkah 6 (Production & Preview).

## 8. Deploy
Klik **Save and Deploy**. Setiap `git push` ke `main` otomatis membangun ulang.
File `public/_redirects` membuat semua route SPA (mis. `/properties/abc`) tidak 404.

## 9. Uji website online
- [ ] Home tampil, search mengarah ke `/properties?q=...`
- [ ] Filter & Load More bekerja, refresh di `/properties/slug` tidak 404
- [ ] Kirim form kontak → baris baru muncul di tabel `inquiries` (Supabase Table Editor)
- [ ] Newsletter tersimpan; email ganda menampilkan "sudah terdaftar"
- [ ] `/sitemap.xml` dan `/robots.txt` dapat dibuka
- [ ] Cek di HP (Chrome & Safari): menu mobile, tidak ada scroll horizontal

## 10. Custom domain (nanti)
**Pages project → Custom domains → Set up a domain**. Bila domain dikelola di Cloudflare,
DNS diatur otomatis; bila tidak, tambahkan CNAME ke `<project>.pages.dev`.
Setelah aktif, ubah `VITE_SITE_URL` ke domain baru lalu deploy ulang.
Di Supabase, tambahkan domain ke **Authentication → URL Configuration** (untuk Phase 4).

---

## Batasan free tier (dicek Desember 2026 — selalu cek ulang halaman pricing resmi)

**Supabase Free**
- 2 project aktif; database 500 MB per project; RAM 500 MB (shared CPU)
- 1 GB file storage; 5 GB egress (+5 GB cached egress)
- 50.000 monthly active users (Auth)
- **Project di-pause setelah 1 minggu tanpa aktivitas** — harus di-resume manual dari dashboard.
  Website yang rutin dikunjungi tidak terdampak; untuk website baru yang sepi, cek dashboard secara berkala.
- Tidak ada backup otomatis → lakukan export berkala (Database → Backups / `pg_dump`).
- Tips hemat storage/egress: unggah foto WebP/JPEG ≤ 300 KB, lebar ±1600 px.

**Cloudflare Pages Free**
- 500 build per bulan, 1 build bersamaan, timeout build 20 menit
- Maksimal 20.000 file per situs, 25 MiB per file
- 100 custom domain per project; bandwidth & request statis tanpa batas

**GitHub Free** — repository private tanpa batas untuk penggunaan pribadi.

Tidak ada langkah di panduan ini yang mengaktifkan layanan berbayar. Jangan memasukkan
kartu pembayaran atau meng-upgrade plan tanpa keputusan Anda sendiri.
