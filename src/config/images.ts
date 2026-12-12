/**
 * Foto dekoratif dari Unsplash (Unsplash License: gratis, termasuk komersial, tanpa atribusi wajib).
 * Hanya foto gratis (images.unsplash.com), bukan Unsplash+.
 * Foto listing properti asli harus foto properti itu sendiri — unggah via dashboard admin.
 */
const U = (id: string) => `https://images.unsplash.com/${id}`;

export const SITE_IMAGES = {
  /** Rumah batu beratap runcing (ditampilkan grayscale seperti referensi) */
  hero: U('photo-1588880331179-bc9b93a8cb5e'),
  /** Gedung hunian putih tinggi — section Features */
  features: U('photo-1515829231605-2d8e4455af56'),
  /** Rumah kayu A-frame di hutan — section Contact */
  contact: U('photo-1595521624992-48a59aef95e3'),
  /** Interior ruang tamu — halaman About */
  about: U('photo-1598928506311-c55ded91a20c'),
} as const;
