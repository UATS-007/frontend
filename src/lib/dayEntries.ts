import { MIN_DAY_HOURS, type DaySettings } from '@/lib/daySettings';

export interface DayRecord {
  wakeUp: string;
  bedtime: string;
  hours: Record<number, string>;
}

export const DAY_RECORDS_STORAGE_KEY = 'uats_day_records_v1';

export const DEFAULT_DAY_RECORD: DayRecord = {
  wakeUp: '07:00',
  bedtime: '22:30',
  hours: {},
};

export function getWeekdayName(dateIso: string, locale = 'en-US'): string {
  const [year, month, day] = dateIso.split('-').map(Number);
  if (!year || !month || !day) return '';
  const date = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat(locale, { weekday: 'long', timeZone: 'UTC' }).format(date);
}

export function getSafeScheduleHours(settings: DaySettings): number[] {
  const start = Math.max(0, Math.min(23, settings.dayStart));
  const rawEnd = Math.max(0, Math.min(23, settings.dayEnd));
  const span = rawEnd - start + 1;

  const end =
    span >= MIN_DAY_HOURS ? rawEnd : Math.min(23, start + MIN_DAY_HOURS - 1);

  const hours: number[] = [];
  for (let h = start; h <= end; h += 1) {
    hours.push(h);
  }
  return hours;
}

function sanitizeHours(rawHours: unknown): Record<number, string> {
  if (!rawHours || typeof rawHours !== 'object') return {};

  const result: Record<number, string> = {};
  for (const [key, value] of Object.entries(rawHours as Record<string, unknown>)) {
    const hour = Number(key);
    if (!Number.isInteger(hour) || hour < 0 || hour > 23) continue;
    if (typeof value === 'string') {
      result[hour] = value;
    }
  }
  return result;
}

export function loadDayRecord(dateIso: string): DayRecord {
  if (typeof window === 'undefined') {
    return { ...DEFAULT_DAY_RECORD, hours: {} };
  }

  try {
    const raw = window.localStorage.getItem(DAY_RECORDS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_DAY_RECORD, hours: {} };

    const parsed = JSON.parse(raw) as Record<string, Partial<DayRecord>>;
    const entry = parsed?.[dateIso];
    if (!entry) return { ...DEFAULT_DAY_RECORD, hours: {} };

    return {
      wakeUp: typeof entry.wakeUp === 'string' ? entry.wakeUp : DEFAULT_DAY_RECORD.wakeUp,
      bedtime: typeof entry.bedtime === 'string' ? entry.bedtime : DEFAULT_DAY_RECORD.bedtime,
      hours: sanitizeHours(entry.hours),
    };
  } catch {
    return { ...DEFAULT_DAY_RECORD, hours: {} };
  }
}

export function saveDayRecord(dateIso: string, record: DayRecord): void {
  if (typeof window === 'undefined') return;

  try {
    const raw = window.localStorage.getItem(DAY_RECORDS_STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as Record<string, DayRecord>) : {};
    parsed[dateIso] = {
      wakeUp: record.wakeUp,
      bedtime: record.bedtime,
      hours: sanitizeHours(record.hours),
    };
    window.localStorage.setItem(DAY_RECORDS_STORAGE_KEY, JSON.stringify(parsed));
  } catch {
    // ignore storage errors
  }
}