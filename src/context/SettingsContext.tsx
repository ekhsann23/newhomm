import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { DEFAULT_SETTINGS } from '@/config/site';
import { fetchSettings } from '@/services/settings';
import type { SiteSettings } from '@/types';

const SettingsContext = createContext<SiteSettings>(DEFAULT_SETTINGS);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    let alive = true;
    fetchSettings()
      .then((s) => alive && setSettings(s))
      .catch((e) => console.warn('[settings] memakai nilai default:', e?.message ?? e));
    return () => {
      alive = false;
    };
  }, []);

  return <SettingsContext.Provider value={settings}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  return useContext(SettingsContext);
}
