// hooks/useThemeSettings.ts
import { useQuery } from '@tanstack/react-query';
import API_URL from '../config/api';
import WP_IDS from '../config/wordpressIds';
import type { ThemeSettings } from '../types/blog/blog';

async function getThemeSettings(): Promise<ThemeSettings> {
  const res = await fetch(`${API_URL}/pages/${WP_IDS.themeSettingsId}?acf_format=standard`);
  const data = await res.json();
  return data.acf as ThemeSettings;
}

function useThemeSettings() {
  const { data } = useQuery<ThemeSettings>({
    queryKey: ['theme-settings'],
    queryFn: getThemeSettings,
    staleTime: 1000 * 60 * 10, 
  });

  return { themeSettings: data ?? null };
}

export default useThemeSettings;