import { useTheme } from '@/hooks/useTheme';
import { THEMES } from '@/lib/themes';
import { cn } from '@/lib/utils';
import type { ThemeMode } from '@/types/theme';

const MODE_OPTIONS: readonly { value: ThemeMode; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

export function ThemeSelector() {
  const { theme, mode, setTheme, setMode } = useTheme();

  return (
    <section aria-labelledby="theme-settings-heading" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2
          id="theme-settings-heading"
          className="font-heading text-primary text-2xl font-semibold"
        >
          Theme
        </h2>

        <div
          role="group"
          aria-label="Color mode"
          className="border-border bg-card inline-flex rounded-full border p-1"
        >
          {MODE_OPTIONS.map((option) => {
            const isActive = mode === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => setMode(option.value)}
                className={cn(
                  'focus-visible:ring-ring rounded-full px-3.5 py-1 text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <fieldset className="border-0 p-0">
        <legend className="sr-only">Color theme</legend>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {THEMES.map((themeDef) => {
            const isSelected = theme === themeDef.id;
            const previewPalette = themeDef[mode];

            return (
              <label
                key={themeDef.id}
                className={cn(
                  'bg-card focus-within:ring-ring flex cursor-pointer flex-col gap-2 rounded-xl border p-2.5 text-left transition-all focus-within:ring-2 focus-within:ring-offset-2',
                  isSelected
                    ? 'border-primary ring-primary/30 ring-2'
                    : 'border-border hover:border-primary/60'
                )}
              >
                <input
                  type="radio"
                  name="app-theme"
                  value={themeDef.id}
                  checked={isSelected}
                  onChange={() => setTheme(themeDef.id)}
                  className="sr-only"
                />

                <div
                  aria-hidden="true"
                  className="flex h-14 w-full items-center justify-between rounded-lg border px-3"
                  style={{
                    backgroundColor: previewPalette.paper,
                    borderColor: previewPalette.line,
                  }}
                >
                  <span
                    className="font-heading text-xl leading-none font-semibold"
                    style={{ color: previewPalette.ink }}
                  >
                    Aa
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span
                      className="h-3.5 w-3.5 rounded-full"
                      style={{ backgroundColor: previewPalette.wine }}
                    />
                    <span
                      className="h-3.5 w-3.5 rounded-full"
                      style={{ backgroundColor: previewPalette.b[1] }}
                    />
                  </span>
                </div>

                <span className="text-foreground text-sm leading-tight font-medium">
                  {themeDef.name}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
    </section>
  );
}
