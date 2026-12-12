# Admin Guide — new.Homm

Dashboard: **https://newhomm.netlify.app/admin** (login: `/admin/login`).

## Membuat akun admin (sekali saja)
1. Supabase → **Authentication → Users → Add user → Create new user**. Isi email & password
   Anda sendiri, centang **Auto Confirm User**.
2. Supabase → **SQL Editor**, jalankan (ganti email):
   ```sql
   insert into public.admin_profiles (user_id, full_name, role)
   select id, 'Nama Anda', 'admin' from auth.users where email = 'email-anda@contoh.com';
   ```
3. Disarankan: **Authentication → Sign In / Providers → matikan "Allow new users to sign up"**.
   (Akun yang mendaftar sendiri tetap tidak bisa mengakses data admin karena RLS, tapi lebih rapi ditutup.)

Akun yang login tetapi tidak ada di `admin_profiles` akan melihat pesan "Akun ini bukan admin".

## Menu
| Menu | Fungsi |
|---|---|
| **Overview** | Total properti, listing aktif (tersedia & dipublikasikan), terjual, tersewa, total & inquiry baru, 5 inquiry baru terakhir. |
| **Properti** | Cari, publikasikan/sembunyikan (ikon mata), featured (ikon bintang), edit, hapus (foto ikut terhapus). |
| **Tambah/Edit properti** | Semua field listing. Fasilitas: satu per baris. Slug dibuat otomatis dari judul. Simpan dulu, lalu unggah foto. |
| **Foto** | Unggah banyak sekaligus; otomatis dikompres ke WebP maks. 1600 px. Foto teratas = foto utama. Atur urutan (panah), alt text, hapus. |
| **Inquiry** | Filter status (New, Contacted, Follow Up, Closed), lihat detail, balas via email/telepon/WhatsApp, ubah status, catatan admin, hapus. |
| **Pengaturan** | Nama brand, logo, headline & subheadline Home, deskripsi, WhatsApp, telepon, email, alamat, social media, catatan footer. Kolom kosong = tidak ditampilkan di website. |

## Tips
- **Draft**: properti dengan "Publikasikan" tidak dicentang tidak tampil untuk pengunjung (dijaga RLS).
- **Data DEMO**: setelah properti asli diisi, hapus listing berlabel DEMO dari menu Properti.
- **Foto**: gunakan foto milik sendiri atau yang berlisensi. Batas Storage Supabase Free 1 GB.
- **Keamanan**: semua aturan akses ada di database (RLS). Menyembunyikan halaman admin bukan pengaman;
  jangan pernah membagikan `service_role` key.
