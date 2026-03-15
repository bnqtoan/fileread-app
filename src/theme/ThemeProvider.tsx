import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { colors } from './colors';
import { spacing } from './spacing';
import { typography } from './typography';
import { getThemePreference, setThemePreference, ThemePreference } from '../storage/theme-store';

type ColorPalette = typeof colors.dark;

export interface Theme {
  colors: ColorPalette;
  spacing: typeof spacing;
  typography: typeof typography;
  name: 'dark' | 'light';
}

interface ThemeContextValue {
  theme: Theme;
  preference: ThemePreference;
  setPreference: (pref: ThemePreference) => void;
}

const createTheme = (name: 'dark' | 'light'): Theme => ({
  colors: colors[name] as ColorPalette,
  spacing,
  typography,
  name,
});

const darkTheme = createTheme('dark');
const lightTheme = createTheme('light');

const ThemeContext = createContext<ThemeContextValue>({
  theme: darkTheme,
  preference: 'dark',
  setPreference: () => {},
});

export function useTheme() {
  const { theme } = useContext(ThemeContext);
  return theme;
}

export function useThemePreference() {
  const { preference, setPreference } = useContext(ThemeContext);
  return { preference, setPreference };
}

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const systemColorScheme = useColorScheme();
  const [preference, setPreferenceState] = useState<ThemePreference>(() => getThemePreference());

  const resolvedThemeName = useCallback((): 'dark' | 'light' => {
    if (preference === 'system') {
      return systemColorScheme === 'light' ? 'light' : 'dark';
    }
    return preference;
  }, [preference, systemColorScheme]);

  const theme = resolvedThemeName() === 'light' ? lightTheme : darkTheme;

  const setPreference = useCallback((pref: ThemePreference) => {
    setThemePreference(pref);
    setPreferenceState(pref);
  }, []);

  const value: ThemeContextValue = {
    theme,
    preference,
    setPreference,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}
