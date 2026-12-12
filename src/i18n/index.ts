import { id, type Dictionary } from './id';
import { en } from './en';

export type Locale = 'id' | 'en';
const dictionaries: Record<Locale, Dictionary> = { id, en };

/** Bahasa aktif. Untuk saat ini selalu Bahasa Indonesia; ganti di sini saat fitur EN diaktifkan. */
export const locale: Locale = 'id';
export const t: Dictionary = dictionaries[locale];
