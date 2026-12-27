import { useCallback, useLayoutEffect, useMemo, useState, type ReactNode } from 'react';
import { ThemeContext, type ThemeContextValue } from '@/context/theme-context';
import { applyThemeToDocument } from '@/lib/themes';
import { themeStorage, type ThemeStorage } from '@/services/themeStorage';
import type { ThemeMode, ThemeName, ThemePreference } from '@/types/theme';

interface ThemeProviderProps {
  children: ReactNode;
  storage?: ThemeStorage;
}

export function ThemeProvider({ children, storage = themeStorage }: ThemeProviderProps) {
  const [preference, setPreference] = useState<ThemePreference>(() => storage.get());

  useLayoutEffect(() => {
    applyThemeToDocument(preference);
  }, [preference]);

  const setTheme = useCallback(
    (theme: ThemeName) => {
      setPreference((prev) => {
        const next: ThemePreference = { ...prev, theme };
        storage.set(next);
        return next;
      });
    },
    [storage]
  );

  const setMode = useCallback(
    (mode: ThemeMode) => {
      setPreference((prev) => {
        const next: ThemePreference = { ...prev, mode };
        storage.set(next);
        return next;
      });
    },
    [storage]
  );

  const toggleMode = useCallback(() => {
    setPreference((prev) => {
      const next: ThemePreference = {
        ...prev,
        mode: prev.mode === 'light' ? 'dark' : 'light',
      };
      storage.set(next);
      return next;
    });
  }, [storage]);

  const value: ThemeContextValue = useMemo(
    () => ({
      theme: preference.theme,
      mode: preference.mode,
      setTheme,
      setMode,
      toggleMode,
    }),
    [preference.theme, preference.mode, setTheme, setMode, toggleMode]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
