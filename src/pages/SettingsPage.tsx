import { Link } from 'react-router-dom';
import { ThemeSelector } from '@/components/settings/ThemeSelector';
import { DaySettingsSection } from '@/components/settings/DaySettingsSection';
import { buttonVariants } from '@/components/ui/button';
import { PATH_HOME } from '@/constants/routes';
import { cn } from '@/lib/utils';

export function SettingsPage() {
  return (
    <section className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-col items-center gap-3 text-center">
        <h1 className="font-heading text-4xl font-normal text-primary">Settings</h1>
        <p className="text-sm text-muted-foreground">
          Settings apply across the app and are saved in this browser.
        </p>
        <Link
          to={PATH_HOME}
          className={cn(
            buttonVariants({ variant: 'outline' }),
            'rounded-full border-foreground/70 px-5 py-1.5 font-heading text-base text-foreground hover:bg-muted'
          )}
        >
          ← Back
        </Link>
      </div>

      <div className="space-y-6 rounded-2xl border border-border bg-card p-6 sm:p-8">
        <ThemeSelector />
        <DaySettingsSection />
      </div>
    </section>
  );
}
