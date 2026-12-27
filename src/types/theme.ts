export type ThemeName = 'wine' | 'forest' | 'indigo' | 'sea' | 'graphite';

export type ThemeMode = 'light' | 'dark';

export interface ThemePalette {
  paper: string;
  sheet: string;
  ink: string;
  muted: string;
  wine: string;
  line: string;
  wash: string;
  b: readonly [string, string, string, string, string];
}

export interface ThemeDefinition {
  id: ThemeName;
  name: string;
  light: ThemePalette;
  dark: ThemePalette;
}

export interface ThemePreference {
  theme: ThemeName;
  mode: ThemeMode;
}
