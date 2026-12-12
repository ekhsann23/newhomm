/** Ubah 0812… / +62812… menjadi 62812… untuk wa.me */
export function toWaNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('0')) return '62' + digits.slice(1);
  return digits;
}

export function whatsappLink(number: string, text?: string): string | null {
  const n = toWaNumber(number || '');
  if (n.length < 9) return null;
  return `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}
