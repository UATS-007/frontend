import type { ThemeDefinition, ThemeMode, ThemeName, ThemePreference } from '@/types/theme';

export const THEMES: readonly ThemeDefinition[] = [
  {
    id: 'wine',
    name: 'Cherry',
    light: {
      paper: '#f7f3ee',
      sheet: '#fbf9f6',
      ink: '#3a2a2d',
      muted: '#7d6a6d',
      wine: '#8c2b3f',
      line: '#cdbfc0',
      wash: '#f0e4e4',
      b: ['#8c2b3f', '#b9798a', '#5d4a4f', '#a8574a', '#7a6a8a'],
    },
    dark: {
      paper: '#1b1517',
      sheet: '#241c1f',
      ink: '#ebe0dd',
      muted: '#a8979a',
      wine: '#e08a9b',
      line: '#4a3b3f',
      wash: '#32252a',
      b: ['#c0566b', '#8f5a68', '#9a8589', '#c57d6e', '#8b7ba0'],
    },
  },
  {
    id: 'forest',
    name: 'Forest',
    light: {
      paper: '#f3f5f0',
      sheet: '#fafbf8',
      ink: '#223029',
      muted: '#66756b',
      wine: '#2f5d50',
      line: '#c6d0c8',
      wash: '#e4ece6',
      b: ['#2f5d50', '#6e9a88', '#4a5a52', '#8a7a3c', '#5a6f8a'],
    },
    dark: {
      paper: '#141a17',
      sheet: '#1b231f',
      ink: '#e3ece6',
      muted: '#98a89e',
      wine: '#7fbfa8',
      line: '#33423a',
      wash: '#24322b',
      b: ['#5fa88e', '#4f7a69', '#8a9a90', '#c0a95a', '#7f94b0'],
    },
  },
  {
    id: 'indigo',
    name: 'Blue ink',
    light: {
      paper: '#f4f4f0',
      sheet: '#fbfbf8',
      ink: '#232842',
      muted: '#6b6f88',
      wine: '#2d3f7a',
      line: '#cbcbd6',
      wash: '#e6e8f2',
      b: ['#2d3f7a', '#6b7bb0', '#4a4f66', '#a0584a', '#5a8a7a'],
    },
    dark: {
      paper: '#14151d',
      sheet: '#1c1e29',
      ink: '#e6e7f2',
      muted: '#a0a3bb',
      wine: '#9fb0f0',
      line: '#363a50',
      wash: '#252839',
      b: ['#7f93e0', '#5a68a0', '#9a9db5', '#d08a7a', '#7fb5a5'],
    },
  },
  {
    id: 'sea',
    name: 'Sea',
    light: {
      paper: '#f1f5f6',
      sheet: '#f9fbfb',
      ink: '#1f3236',
      muted: '#62787c',
      wine: '#1f6f78',
      line: '#c3d3d6',
      wash: '#dfecee',
      b: ['#1f6f78', '#5aa0a8', '#46595c', '#b0684a', '#6a7ab0'],
    },
    dark: {
      paper: '#101a1c',
      sheet: '#172325',
      ink: '#dfeced',
      muted: '#93aaad',
      wine: '#6fc3cc',
      line: '#2f4246',
      wash: '#1f3033',
      b: ['#4fb0ba', '#3f7f86', '#8aa0a3', '#d08a6a', '#8a9ae0'],
    },
  },
  {
    id: 'graphite',
    name: 'Graphite & mustard',
    light: {
      paper: '#f6f3ee',
      sheet: '#fbf9f6',
      ink: '#3a3a3c',
      muted: '#7a7872',
      wine: '#8a5f00',
      line: '#d3cdc3',
      wash: '#f0e7d2',
      b: ['#8a5f00', '#8a8780', '#3a3a3c', '#b08a3a', '#6a6458'],
    },
    dark: {
      paper: '#1a1a1b',
      sheet: '#232324',
      ink: '#e8e6e1',
      muted: '#a09d96',
      wine: '#e0aa3a',
      line: '#44433f',
      wash: '#33301f',
      b: ['#e0aa3a', '#8a8780', '#b8b4aa', '#a09070', '#7a7a80'],
    },
  },
];

export const DEFAULT_THEME_PREFERENCE: ThemePreference = {
  theme: 'wine',
  mode: 'light',
};

const THEME_IDS = new Set<string>(THEMES.map((theme) => theme.id));

export function isThemeName(value: unknown): value is ThemeName {
  return typeof value === 'string' && THEME_IDS.has(value);
}

export function isThemeMode(value: unknown): value is ThemeMode {
  return value === 'light' || value === 'dark';
}

export function getThemeById(id: ThemeName): ThemeDefinition {
  return THEMES.find((theme) => theme.id === id) ?? THEMES[0];
}

export function applyThemeToDocument(
  preference: ThemePreference,
  root: HTMLElement = document.documentElement
): void {
  const themeDef = getThemeById(preference.theme);
  const palette = themeDef[preference.mode];
  const primaryForeground = preference.mode === 'dark' ? palette.paper : '#ffffff';

  root.dataset.theme = themeDef.id;
  root.classList.toggle('dark', preference.mode === 'dark');

  const variables: Record<string, string> = {
    '--background': palette.paper,
    '--card': palette.sheet,
    '--popover': palette.sheet,
    '--foreground': palette.ink,
    '--card-foreground': palette.ink,
    '--popover-foreground': palette.ink,
    '--secondary-foreground': palette.ink,
    '--muted-foreground': palette.muted,
    '--primary': palette.wine,
    '--ring': palette.wine,
    '--accent-foreground': palette.wine,
    '--primary-foreground': primaryForeground,
    '--border': palette.line,
    '--input': palette.line,
    '--muted': palette.wash,
    '--secondary': palette.wash,
    '--accent': palette.wash,
    '--chart-1': palette.b[0],
    '--chart-2': palette.b[1],
    '--chart-3': palette.b[2],
    '--chart-4': palette.b[3],
    '--chart-5': palette.b[4],
  };

  for (const [name, value] of Object.entries(variables)) {
    root.style.setProperty(name, value);
  }
}
