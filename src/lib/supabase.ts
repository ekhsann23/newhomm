import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

/** true bila environment variable Supabase sudah diisi. */
export const isSupabaseConfigured = Boolean(url && anonKey);

/**
 * Client Supabase memakai anon key saja. Keamanan data dijamin oleh RLS di database,
 * bukan oleh frontend. service_role key TIDAK BOLEH ada di aplikasi ini.
 */
export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url as string, anonKey as string, {
      auth: { persistSession: true, autoRefreshToken: true },
    })
  : null;

export class BackendNotConfiguredError extends Error {
  constructor() {
    super('Supabase belum dikonfigurasi');
    this.name = 'BackendNotConfiguredError';
  }
}
