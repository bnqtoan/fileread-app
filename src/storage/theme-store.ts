import { storage, STORAGE_KEYS } from './mmkv';

export type ThemePreference = 'dark' | 'light' | 'system';

const DEFAULT_THEME: ThemePreference = 'dark';

export function getThemePreference(): ThemePreference {
  const stored = storage.getString(STORAGE_KEYS.THEME);
  if (stored === 'dark' || stored === 'light' || stored === 'system') {
    return stored;
  }
  return DEFAULT_THEME;
}

export function setThemePreference(preference: ThemePreference): void {
  storage.set(STORAGE_KEYS.THEME, preference);
}

export function clearThemePreference(): void {
  storage.remove(STORAGE_KEYS.THEME);
}
