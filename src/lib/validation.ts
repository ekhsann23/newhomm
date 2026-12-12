export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Nomor Indonesia: 08xx / 628xx / +628xx, 9–13 digit setelah prefix negara. */
export const PHONE_RE = /^(\+62|62|0)8[1-9][0-9]{6,11}$/;

export function normalizePhone(raw: string): string {
  return raw.replace(/[\s\-().]/g, '');
}

export function isValidEmail(v: string) {
  return EMAIL_RE.test(v.trim());
}

export function isValidPhone(v: string) {
  return PHONE_RE.test(normalizePhone(v));
}

export interface InquiryErrors {
  full_name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export function validateInquiry(v: { full_name: string; email: string; phone: string; message: string }) {
  const e: InquiryErrors = {};
  const name = v.full_name.trim();
  if (name.length < 2) e.full_name = 'Nama minimal 2 karakter.';
  else if (name.length > 100) e.full_name = 'Nama maksimal 100 karakter.';
  if (!v.email.trim()) e.email = 'Email wajib diisi.';
  else if (!isValidEmail(v.email)) e.email = 'Format email tidak valid.';
  if (!v.phone.trim()) e.phone = 'Nomor telepon wajib diisi.';
  else if (!isValidPhone(v.phone)) e.phone = 'Gunakan nomor Indonesia, contoh 0812xxxxxxx.';
  const msg = v.message.trim();
  if (msg.length < 10) e.message = 'Pesan minimal 10 karakter.';
  else if (msg.length > 2000) e.message = 'Pesan maksimal 2000 karakter.';
  return e;
}
