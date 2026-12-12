import { DEFAULT_SETTINGS } from '@/config/site';
import { supabase } from '@/lib/supabase';
import type { SiteSettings } from '@/types';

export async function fetchSettings(): Promise<SiteSettings> {
  if (!supabase) return DEFAULT_SETTINGS;
  const { data, error } = await supabase.from('website_settings').select('setting_key, setting_value');
  if (error) throw error;
  const merged: Record<string, unknown> = { ...DEFAULT_SETTINGS };
  for (const row of data ?? []) {
    if (row.setting_key in DEFAULT_SETTINGS && row.setting_value !== null) {
      merged[row.setting_key] = row.setting_value;
    }
  }
  return merged as unknown as SiteSettings;
}
