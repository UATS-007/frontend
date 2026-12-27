import { DEFAULT_THEME_PREFERENCE, isThemeMode, isThemeName } from '@/lib/themes';
import type { ThemePreference } from '@/types/theme';

export const THEME_STORAGE_KEY = 'year-by-year-theme';

export interface ThemeStorage {
  get: () => ThemePreference;
  set: (preference: ThemePreference) => void;
  clear: () => void;
}

function getBrowserLocalStorage(): Storage | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function createLocalStorageThemeStorage(storage?: Storage | null): ThemeStorage {
  const resolveStorage = (): Storage | null =>
    storage !== undefined ? storage : getBrowserLocalStorage();

  return {
    get(): ThemePreference {
      const target = resolveStorage();
      if (!target) {
        return { ...DEFAULT_THEME_PREFERENCE };
      }

      try {
        const raw = target.getItem(THEME_STORAGE_KEY);
        if (!raw) {
          return { ...DEFAULT_THEME_PREFERENCE };
        }

        const parsed: unknown = JSON.parse(raw);
        if (typeof parsed !== 'object' || parsed === null) {
          return { ...DEFAULT_THEME_PREFERENCE };
        }

        const candidate = parsed as Record<string, unknown>;
        return {
          theme: isThemeName(candidate.theme) ? candidate.theme : DEFAULT_THEME_PREFERENCE.theme,
          mode: isThemeMode(candidate.mode) ? candidate.mode : DEFAULT_THEME_PREFERENCE.mode,
        };
      } catch {
        return { ...DEFAULT_THEME_PREFERENCE };
      }
    },

    set(preference: ThemePreference): void {
      const target = resolveStorage();
      if (!target) {
        return;
      }

      try {
        target.setItem(THEME_STORAGE_KEY, JSON.stringify(preference));
      } catch {
        // Ignore storage write errors (e.g., quota exceeded or private mode).
      }
    },

    clear(): void {
      const target = resolveStorage();
      if (!target) {
        return;
      }

      try {
        target.removeItem(THEME_STORAGE_KEY);
      } catch {
        // Ignore storage errors when clearing preferences.
      }
    },
  };
}

export const themeStorage: ThemeStorage = createLocalStorageThemeStorage();
