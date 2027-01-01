import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DEFAULT_DAY_SETTINGS,
  HOUR_OPTIONS,
  MIN_DAY_HOURS,
  formatHour,
  getScheduleDurationHours,
  isValidDayRange,
  loadDaySettings,
  saveDaySettings,
  type DaySettings,
} from '@/lib/daySettings';

export function DaySettingsSection() {
  const [settings, setSettings] = useState<DaySettings>(() => loadDaySettings());
  const [error, setError] = useState<string | null>(null);

 const handleRangeChange = (field: 'dayStart' | 'dayEnd', value: string | null) => {
  if (value === null) return;
  const numericValue = Number(value);
  const next: DaySettings = { ...settings, [field]: numericValue };

  if (!isValidDayRange(next.dayStart, next.dayEnd)) {
    setError(`Schedule must span at least ${MIN_DAY_HOURS} hours.`);
    setSettings(next);
    return;
  }

  setError(null);
  setSettings(next);
  saveDaySettings(next);
};

const handleNewDayChange = (value: string | null) => {
  if (value === null) return;
  const next: DaySettings = { ...settings, newDayStartsAt: Number(value) };
  setSettings(next);
  saveDaySettings(next);
};

  const handleReset = () => {
    setError(null);
    setSettings(DEFAULT_DAY_SETTINGS);
    saveDaySettings(DEFAULT_DAY_SETTINGS);
  };

  const totalHours = getScheduleDurationHours(settings.dayStart, settings.dayEnd);

  return (
    <section
      aria-labelledby="day-settings-heading"
      className="space-y-5 border-t border-dashed border-border pt-6"
    >
      <h2 id="day-settings-heading" className="font-heading text-2xl font-normal text-primary">
        Day
      </h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="day-start-select" className="font-heading text-base text-primary">
            Day start
          </label>
          <Select
            value={String(settings.dayStart)}
            onValueChange={(value) => handleRangeChange('dayStart', value)}
          >
            <SelectTrigger id="day-start-select" className="w-full bg-card">
              <SelectValue>{formatHour(settings.dayStart)}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              {HOUR_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={String(option.value)}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="day-end-select" className="font-heading text-base text-primary">
            Day end
          </label>
          <Select
            value={String(settings.dayEnd)}
            onValueChange={(value) => handleRangeChange('dayEnd', value)}
          >
            <SelectTrigger id="day-end-select" className="w-full bg-card">
              <SelectValue>{formatHour(settings.dayEnd)}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              {HOUR_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={String(option.value)}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="new-day-select" className="font-heading text-base text-primary">
            New day starts at
          </label>
          <Select
            value={String(settings.newDayStartsAt)}
            onValueChange={handleNewDayChange}
          >
            <SelectTrigger id="new-day-select" className="w-full bg-card">
              <SelectValue>{formatHour(settings.newDayStartsAt)}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              {HOUR_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={String(option.value)}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : (
        <p className="text-sm text-foreground">
          Day schedule: {formatHour(settings.dayStart)} to {formatHour(settings.dayEnd)},{' '}
          {totalHours} hours.
        </p>
      )}

      <p className="text-sm italic text-muted-foreground">
        If you narrow the schedule, entries outside it are not deleted. The day page will show how
        many there are and let you view them. Before the selected new day hour, the app opens the
        previous date.
      </p>

      <div className="border-t border-dashed border-border pt-6 text-center">
        <Button
          type="button"
          variant="outline"
          onClick={handleReset}
          className="rounded-full border-primary/70 px-6 py-2 font-heading text-base text-primary hover:bg-primary/5"
        >
          Reset settings
        </Button>
      </div>
    </section>
  );
}