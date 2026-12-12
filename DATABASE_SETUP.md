# Database Setup (Supabase)

## 1. Buat project
1. Daftar di https://supabase.com (gratis, login dengan GitHub bisa).
2. **New project** → isi nama `newhomm`, buat password database yang kuat (simpan di password manager),
   pilih region **Southeast Asia (Singapore)**, plan **Free**.

## 2. Jalankan migration
1. Buka **SQL Editor → New query**.
2. Salin seluruh isi `supabase/migrations/20261212000000_initial_schema.sql` → **Run**.
3. Jalankan juga migration lain di `supabase/migrations/` sesuai urutan nama file.
4. Buat query baru, salin isi `supabase/seed.sql` → **Run** (data DEMO, kategori, settings).

Migration membuat 7 tabel, index, constraint, trigger `updated_at`, fungsi `is_admin()`,
seluruh **RLS policy**, dan bucket Storage `property-images` (publik baca, maks 5 MB,
JPEG/PNG/WebP/AVIF).

## 3. Ambil kunci API
**Project Settings → API**:
- `Project URL` → `VITE_SUPABASE_URL`
- `anon public` key → `VITE_SUPABASE_ANON_KEY`

⚠️ **Jangan pernah** memakai `service_role` key di frontend, `.env` yang di-commit,
atau Cloudflare Pages. Key tersebut melewati semua RLS.

## 4. Buat akun admin (dipakai di Phase 4)
1. **Authentication → Users → Add user → Create new user** (email + password, centang *Auto Confirm*).
2. Di SQL Editor:
```sql
insert into public.admin_profiles (user_id, full_name, role)
select id, 'Nama Admin', 'admin' from auth.users where email = 'admin@domainanda.com';
```
3. Disarankan: **Authentication → Providers → Email → matikan "Allow new users to sign up"**
   agar orang lain tidak bisa mendaftar. (Mendaftar pun tidak memberi akses admin, karena
   akses ditentukan oleh tabel `admin_profiles`, tetapi lebih rapi bila ditutup.)

## 5. Ringkasan keamanan (RLS)
| Tabel | Pengunjung | Admin |
|---|---|---|
| properties | baca yang `is_published = true` | semua |
| property_images | baca bila properti published | semua |
| categories, website_settings | baca | semua |
| inquiries | **insert saja** (status `new`, tanpa catatan) | baca/ubah/hapus |
| newsletter_subscribers | **insert saja** | baca/hapus |
| admin_profiles | — | baca profil sendiri |

## 6. Uji RLS cepat (SQL Editor)
```sql
-- simulasi pengunjung anonim
set local role anon;
select count(*) from public.inquiries;            -- harus 0 baris terlihat
select count(*) from public.properties where not is_published; -- harus 0
reset role;
```

## 7. Menghapus data DEMO
Setelah properti asli diisi:
```sql
delete from public.properties where is_demo = true;  -- foto ikut terhapus (cascade)
```
