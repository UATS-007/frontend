import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ThemeSelector } from '@/components/settings/ThemeSelector';
import { ThemeProvider } from '@/context/ThemeContext';
import { useTheme } from '@/hooks/useTheme';
import { THEMES } from '@/lib/themes';
import { createLocalStorageThemeStorage, THEME_STORAGE_KEY } from '@/services/themeStorage';

function renderThemeSelector() {
  return render(
    <ThemeProvider>
      <ThemeSelector />
    </ThemeProvider>
  );
}

function ModeToggleProbe() {
  const { mode, toggleMode } = useTheme();
  return (
    <button type="button" onClick={toggleMode}>
      probe:{mode}
    </button>
  );
}

describe('ThemeSelector', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.className = '';
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.removeAttribute('style');
  });

  it('renders all five native radio options and light/dark mode controls with default selection', () => {
    renderThemeSelector();

    for (const theme of THEMES) {
      const radio = screen.getByRole('radio', { name: theme.name });
      expect(radio).toBeInTheDocument();
      expect(radio).toHaveAttribute('name', 'app-theme');
    }

    expect(screen.getByRole('radio', { name: 'Cherry' })).toBeChecked();
    expect(screen.getByRole('button', { name: 'Light' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Dark' })).toHaveAttribute('aria-pressed', 'false');
    expect(document.documentElement.dataset.theme).toBe('wine');
    expect(document.documentElement).not.toHaveClass('dark');
  });

  it('updates theme immediately across document and persists to localStorage', () => {
    renderThemeSelector();

    for (const theme of [...THEMES.slice(1), THEMES[0]]) {
      const radio = screen.getByRole('radio', { name: theme.name });
      fireEvent.click(radio);

      expect(radio).toBeChecked();
      expect(document.documentElement.dataset.theme).toBe(theme.id);
      expect(document.documentElement.style.getPropertyValue('--primary')).toBe(theme.light.wine);
      expect(document.documentElement.style.getPropertyValue('--background')).toBe(
        theme.light.paper
      );

      const saved = JSON.parse(window.localStorage.getItem(THEME_STORAGE_KEY) ?? '{}');
      expect(saved).toEqual({ theme: theme.id, mode: 'light' });
    }
  });

  it('supports keyboard selection on native radio inputs', () => {
    renderThemeSelector();

    const forestRadio = screen.getByRole('radio', { name: 'Forest' });
    forestRadio.focus();
    expect(forestRadio).toHaveFocus();

    fireEvent.click(forestRadio);
    expect(forestRadio).toBeChecked();
    expect(document.documentElement.dataset.theme).toBe('forest');
  });

  it('toggles between light and dark mode immediately and persists selection', () => {
    renderThemeSelector();

    fireEvent.click(screen.getByRole('button', { name: 'Dark' }));

    expect(screen.getByRole('button', { name: 'Dark' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Light' })).toHaveAttribute('aria-pressed', 'false');
    expect(document.documentElement).toHaveClass('dark');
    expect(document.documentElement.style.getPropertyValue('--background')).toBe('#1b1517');
    expect(document.documentElement.style.getPropertyValue('--primary')).toBe('#e08a9b');
    expect(JSON.parse(window.localStorage.getItem(THEME_STORAGE_KEY) ?? '{}')).toEqual({
      theme: 'wine',
      mode: 'dark',
    });

    fireEvent.click(screen.getByRole('button', { name: 'Light' }));

    expect(document.documentElement).not.toHaveClass('dark');
    expect(document.documentElement.style.getPropertyValue('--background')).toBe('#f7f3ee');
  });

  it('restores saved theme and mode on initialization', () => {
    window.localStorage.setItem(
      THEME_STORAGE_KEY,
      JSON.stringify({ theme: 'indigo', mode: 'dark' })
    );

    renderThemeSelector();

    expect(screen.getByRole('radio', { name: 'Blue ink' })).toBeChecked();
    expect(screen.getByRole('button', { name: 'Dark' })).toHaveAttribute('aria-pressed', 'true');
    expect(document.documentElement.dataset.theme).toBe('indigo');
    expect(document.documentElement).toHaveClass('dark');
    expect(document.documentElement.style.getPropertyValue('--primary')).toBe('#9fb0f0');
  });

  it('remains functional when storage throws errors', () => {
    const failingStorage = createLocalStorageThemeStorage({
      length: 0,
      clear: vi.fn(),
      key: vi.fn(() => null),
      getItem: vi.fn(() => {
        throw new Error('Blocked');
      }),
      setItem: vi.fn(() => {
        throw new Error('Blocked');
      }),
      removeItem: vi.fn(),
    });

    render(
      <ThemeProvider storage={failingStorage}>
        <ThemeSelector />
      </ThemeProvider>
    );

    fireEvent.click(screen.getByRole('radio', { name: 'Sea' }));
    expect(document.documentElement.dataset.theme).toBe('sea');
  });

  it('supports toggleMode and throws if useTheme is used outside ThemeProvider', () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<ModeToggleProbe />)).toThrow(
      'useTheme must be used within a ThemeProvider'
    );
    consoleErrorSpy.mockRestore();

    render(
      <ThemeProvider>
        <ModeToggleProbe />
      </ThemeProvider>
    );

    const probe = screen.getByRole('button', { name: 'probe:light' });
    fireEvent.click(probe);
    expect(screen.getByRole('button', { name: 'probe:dark' })).toBeInTheDocument();
  });
});
