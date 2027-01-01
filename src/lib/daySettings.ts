export interface DaySettings {
  dayStart: number;      
  dayEnd: number;        
  newDayStartsAt: number; 
}

export const DEFAULT_DAY_SETTINGS: DaySettings = {
  dayStart: 7,
  dayEnd: 21,
  newDayStartsAt: 0,
};

export const DAY_SETTINGS_STORAGE_KEY = 'uats_day_settings_v1';
export const MIN_DAY_HOURS = 4;

export const HOUR_OPTIONS = Array.from({ length: 24 }, (_, hour) => ({
  value: hour,
  label: `${String(hour).padStart(2, '0')}:00`,
}));

export function formatHour(hour: number): string {
  return `${String(hour).padStart(2, '0')}:00`;
}

export function getScheduleDurationHours(start: number, end: number): number {
  return end - start + 1;
}

export function isValidDayRange(start: number, end: number): boolean {
  return end > start && getScheduleDurationHours(start, end) >= MIN_DAY_HOURS;
}

export const DAY_SETTINGS_UPDATED_EVENT = 'uats-day-settings-updated';

export function loadDaySettings(): DaySettings {
  if (typeof window === 'undefined') return DEFAULT_DAY_SETTINGS;

  try {
    const raw = window.localStorage.getItem(DAY_SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_DAY_SETTINGS;

    const parsed = JSON.parse(raw) as Partial<DaySettings>;
    const dayStart =
      typeof parsed.dayStart === 'number' ? parsed.dayStart : DEFAULT_DAY_SETTINGS.dayStart;
    const dayEnd =
      typeof parsed.dayEnd === 'number' ? parsed.dayEnd : DEFAULT_DAY_SETTINGS.dayEnd;
    const newDayStartsAt =
      typeof parsed.newDayStartsAt === 'number'
        ? parsed.newDayStartsAt
        : DEFAULT_DAY_SETTINGS.newDayStartsAt;

    if (!isValidDayRange(dayStart, dayEnd)) {
      return { ...DEFAULT_DAY_SETTINGS, newDayStartsAt };
    }

    return { dayStart, dayEnd, newDayStartsAt };
  } catch {
    return DEFAULT_DAY_SETTINGS;
  }
}

export function saveDaySettings(settings: DaySettings): void {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(DAY_SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    window.dispatchEvent(new Event(DAY_SETTINGS_UPDATED_EVENT));
  } catch {
    // ignore storage errors
  }
}