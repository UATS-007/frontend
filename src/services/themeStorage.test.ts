import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DEFAULT_THEME_PREFERENCE } from '@/lib/themes';
import { createLocalStorageThemeStorage, THEME_STORAGE_KEY } from '@/services/themeStorage';

describe('themeStorage', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('returns default preference when storage is empty', () => {
    const storage = createLocalStorageThemeStorage(window.localStorage);
    expect(storage.get()).toEqual(DEFAULT_THEME_PREFERENCE);
  });

  it('saves and restores a valid theme preference', () => {
    const storage = createLocalStorageThemeStorage(window.localStorage);
    storage.set({ theme: 'forest', mode: 'dark' });

    expect(storage.get()).toEqual({ theme: 'forest', mode: 'dark' });
  });

  it('falls back to default when stored JSON is malformed', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, '{invalid-json');
    const storage = createLocalStorageThemeStorage(window.localStorage);

    expect(storage.get()).toEqual(DEFAULT_THEME_PREFERENCE);
  });

  it('falls back to default when stored JSON is a primitive or array', () => {
    const storage = createLocalStorageThemeStorage(window.localStorage);

    for (const rawValue of ['null', '123', '"wine"', '[1, 2, 3]']) {
      window.localStorage.setItem(THEME_STORAGE_KEY, rawValue);
      expect(storage.get()).toEqual(DEFAULT_THEME_PREFERENCE);
    }
  });

  it('falls back gracefully for unknown theme ID or mode', () => {
    window.localStorage.setItem(
      THEME_STORAGE_KEY,
      JSON.stringify({ theme: 'unknown-theme', mode: 'sepia' })
    );
    const storage = createLocalStorageThemeStorage(window.localStorage);

    expect(storage.get()).toEqual(DEFAULT_THEME_PREFERENCE);
  });

  it('preserves valid mode even if theme ID is invalid', () => {
    window.localStorage.setItem(
      THEME_STORAGE_KEY,
      JSON.stringify({ theme: 'unknown-theme', mode: 'dark' })
    );
    const storage = createLocalStorageThemeStorage(window.localStorage);

    expect(storage.get()).toEqual({ theme: 'wine', mode: 'dark' });
  });

  it('clears saved preference', () => {
    const storage = createLocalStorageThemeStorage(window.localStorage);
    storage.set({ theme: 'sea', mode: 'dark' });
    storage.clear();

    expect(storage.get()).toEqual(DEFAULT_THEME_PREFERENCE);
  });

  it('handles unavailable or throwing storage without crashing', () => {
    const brokenStorage: Storage = {
      length: 0,
      clear: vi.fn(),
      key: vi.fn(() => null),
      getItem: vi.fn(() => {
        throw new Error('SecurityError');
      }),
      setItem: vi.fn(() => {
        throw new Error('QuotaExceededError');
      }),
      removeItem: vi.fn(() => {
        throw new Error('SecurityError');
      }),
    };

    const storage = createLocalStorageThemeStorage(brokenStorage);

    expect(storage.get()).toEqual(DEFAULT_THEME_PREFERENCE);
    expect(() => storage.set({ theme: 'indigo', mode: 'dark' })).not.toThrow();
    expect(() => storage.clear()).not.toThrow();
  });

  it('handles null storage gracefully', () => {
    const storage = createLocalStorageThemeStorage(null);

    expect(storage.get()).toEqual(DEFAULT_THEME_PREFERENCE);
    expect(() => storage.set({ theme: 'graphite', mode: 'light' })).not.toThrow();
    expect(() => storage.clear()).not.toThrow();
  });
});
