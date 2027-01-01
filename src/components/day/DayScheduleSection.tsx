import { useEffect, useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  DAY_SETTINGS_STORAGE_KEY,
  DAY_SETTINGS_UPDATED_EVENT,
  formatHour,
  loadDaySettings,
  type DaySettings,
} from '@/lib/daySettings';
import {
  getSafeScheduleHours,
  getWeekdayName,
  loadDayRecord,
  saveDayRecord,
  type DayRecord,
} from '@/lib/dayEntries';
interface DayScheduleSectionProps {
  dateIso: string; // YYYY-MM-DD
}

export function DayScheduleSection({ dateIso }: DayScheduleSectionProps) {
  const [daySettings, setDaySettings] = useState<DaySettings>(() => loadDaySettings());
  const [recordState, setRecordState] = useState(() => ({
    dateIso,
    record: loadDayRecord(dateIso),
  }));
  const [showOutOfRangeState, setShowOutOfRangeState] = useState({
    dateIso,
    visible: false,
  });

  if (recordState.dateIso !== dateIso) {
    setRecordState({ dateIso, record: loadDayRecord(dateIso) });
  }

  if (showOutOfRangeState.dateIso !== dateIso) {
    setShowOutOfRangeState({ dateIso, visible: false });
  }

  const record =
    recordState.dateIso === dateIso
      ? recordState.record
      : loadDayRecord(dateIso);
  const showOutOfRange =
    showOutOfRangeState.dateIso === dateIso
      ? showOutOfRangeState.visible
      : false;

  useEffect(() => {
    const syncSettings = () => setDaySettings(loadDaySettings());
    const handleStorage = (event: StorageEvent) => {
      if (event.key === DAY_SETTINGS_STORAGE_KEY || event.key === null) {
        syncSettings();
      }
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener('focus', syncSettings);
    window.addEventListener(DAY_SETTINGS_UPDATED_EVENT, syncSettings);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('focus', syncSettings);
      window.removeEventListener(DAY_SETTINGS_UPDATED_EVENT, syncSettings);
    };
  }, []);

  const visibleHours = useMemo(() => getSafeScheduleHours(daySettings), [daySettings]);
  const weekday = useMemo(() => getWeekdayName(dateIso), [dateIso]);

  const persist = (next: DayRecord) => {
    setRecordState({ dateIso, record: next });
    saveDayRecord(dateIso, next);
  };

  const outOfRangeEntries = useMemo(() => {
    const visibleSet = new Set(visibleHours);
    return Object.entries(record.hours)
      .map(([hourStr, text]) => ({ hour: Number(hourStr), text: text.trim() }))
      .filter((item) => item.text.length > 0 && !visibleSet.has(item.hour))
      .sort((a, b) => a.hour - b.hour);
  }, [record.hours, visibleHours]);

  return (
    <section className="mx-auto max-w-4xl space-y-5 rounded-2xl border border-border bg-card p-6 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-heading text-2xl font-normal text-primary">
          {weekday || 'Day'}
        </h2>
        <span className="text-sm text-muted-foreground">{dateIso}</span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className="font-heading text-base text-primary">Wake-up time</span>
          <input
            type="time"
            value={record.wakeUp}
            onChange={(e) => persist({ ...record, wakeUp: e.target.value })}
            className="h-10 rounded-md border border-input bg-card px-3 text-sm text-foreground"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-heading text-base text-primary">Bedtime</span>
          <input
            type="time"
            value={record.bedtime}
            onChange={(e) => persist({ ...record, bedtime: e.target.value })}
            className="h-10 rounded-md border border-input bg-card px-3 text-sm text-foreground"
          />
        </label>
      </div>

      {outOfRangeEntries.length > 0 && (
        <div className="space-y-2 rounded-lg border border-dashed border-border bg-muted/40 p-3.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm text-foreground">
              {outOfRangeEntries.length}{' '}
              {outOfRangeEntries.length === 1 ? 'entry is' : 'entries are'} outside the current
              schedule ({formatHour(daySettings.dayStart)}–{formatHour(daySettings.dayEnd)}).
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                setShowOutOfRangeState((prev) => ({
                  dateIso,
                  visible: prev.dateIso === dateIso ? !prev.visible : true,
                }))
              }
            >
              {showOutOfRange ? 'Hide' : 'View'}
            </Button>
          </div>

          {showOutOfRange && (
            <ul className="space-y-1 text-sm">
              {outOfRangeEntries.map((item) => (
                <li key={item.hour} className="flex items-baseline gap-3">
                  <span className="font-heading text-base text-primary">
                    {formatHour(item.hour)}
                  </span>
                  <span className="text-foreground">{item.text}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div className="space-y-2.5">
        <h3 className="font-heading text-xl font-normal text-primary">Schedule</h3>

        {visibleHours.map((hour) => (
          <div
            key={hour}
            className="grid grid-cols-[56px_1fr] items-end gap-2.5 pt-1"
          >
            <span className="font-heading text-xl leading-none text-primary">
              {formatHour(hour)}
            </span>
            <input
              type="text"
              value={record.hours[hour] ?? ''}
              onChange={(e) =>
                persist({
                  ...record,
                  hours: { ...record.hours, [hour]: e.target.value },
                })
              }
              placeholder=""
              className="w-full border-b border-dashed border-border bg-transparent pb-1.5 text-base leading-none text-foreground focus:border-primary focus:outline-none"
            />
          </div>
        ))}
      </div>
    </section>
  );
}