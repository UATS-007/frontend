import { useTheme } from '@/hooks/useTheme';
import { THEMES } from '@/lib/themes';
import { cn } from '@/lib/utils';
import type { ThemeMode } from '@/types/theme';

const MODE_OPTIONS: readonly { value: ThemeMode; label: string }[] = [
  { value: 'light', label: 'Світла' },
  { value: 'dark', label: 'Темна' },
];

export function ThemeSelector() {
  const { theme, mode, setTheme, setMode } = useTheme();

  return (
    <section aria-labelledby="theme-settings-heading" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="theme-settings-heading" className="font-heading text-2xl font-normal text-primary">
          Тема
        </h2>

        <div
          role="group"
          aria-label="Режим оформлення"
          className="inline-flex rounded-full border border-border bg-card p-1"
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
                  'rounded-full px-3.5 py-1 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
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

      <div
        role="radiogroup"
        aria-label="Кольорова тема"
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
      >
        {THEMES.map((themeDef) => {
          const isSelected = theme === themeDef.id;
          const previewPalette = themeDef[mode];

          return (
            <button
              key={themeDef.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => setTheme(themeDef.id)}
              className={cn(
                'flex flex-col gap-2 rounded-xl border bg-card p-2.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                isSelected
                  ? 'border-primary ring-2 ring-primary/30'
                  : 'border-border hover:border-primary/60'
              )}
            >
              <div
                aria-hidden="true"
                className="flex h-14 w-full items-center justify-between rounded-lg border px-3"
                style={{
                  backgroundColor: previewPalette.paper,
                  borderColor: previewPalette.line,
                }}
              >
                <span
                  className="font-heading text-xl leading-none"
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

              <span className="font-heading text-lg leading-tight text-foreground">
                {themeDef.name}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
