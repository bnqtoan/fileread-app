let mockStore: Record<string, string> = {};

jest.mock('../mmkv', () => ({
  storage: {
    getString: (key: string) => mockStore[key],
    set: (key: string, value: string) => { mockStore[key] = value; },
    remove: (key: string) => { delete mockStore[key]; },
  },
  STORAGE_KEYS: {
    THEME: 'theme',
    FILE_HISTORY: 'file-history',
  },
}));

import { getThemePreference, setThemePreference, clearThemePreference, ThemePreference } from '../theme-store';

describe('theme-store', () => {
  beforeEach(() => {
    mockStore = {};
  });

  describe('getThemePreference', () => {
    it('returns dark when no preference is set', () => {
      const result = getThemePreference();
      expect(result).toBe('dark');
    });

    it('returns stored preference', () => {
      mockStore['theme'] = 'light';
      const result = getThemePreference();
      expect(result).toBe('light');
    });

    it('returns dark for invalid stored value', () => {
      mockStore['theme'] = 'invalid';
      const result = getThemePreference();
      expect(result).toBe('dark');
    });
  });

  describe('setThemePreference', () => {
    it('stores dark preference', () => {
      setThemePreference('dark');
      expect(mockStore['theme']).toBe('dark');
    });

    it('stores light preference', () => {
      setThemePreference('light');
      expect(mockStore['theme']).toBe('light');
    });

    it('stores system preference', () => {
      setThemePreference('system');
      expect(mockStore['theme']).toBe('system');
    });
  });

  describe('clearThemePreference', () => {
    it('removes stored preference', () => {
      mockStore['theme'] = 'light';
      clearThemePreference();
      expect(mockStore['theme']).toBeUndefined();
    });

    it('returns dark after clearing', () => {
      setThemePreference('light');
      clearThemePreference();
      expect(getThemePreference()).toBe('dark');
    });
  });

  describe('round trip', () => {
    it('set then get returns same value', () => {
      const preferences: ThemePreference[] = ['dark', 'light', 'system'];
      for (const pref of preferences) {
        setThemePreference(pref);
        expect(getThemePreference()).toBe(pref);
      }
    });
  });
});
