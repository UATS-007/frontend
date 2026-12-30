import { Link } from 'react-router-dom';
import { PATH_HOME, PATH_SETTINGS } from '../constants/routes';
import { cn } from '../lib/utils';
import { buttonVariants } from './ui/button';
import { UserMenu } from './UserMenu';

export function Header() {
  return (
    <header className="border-border bg-card border-b">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <Link
          to={PATH_HOME}
          className="font-heading text-primary text-3xl transition-opacity hover:opacity-80"
        >
          Year by Year
        </Link>

        <p className="font-heading text-muted-foreground order-3 w-full text-center text-lg sm:order-2 sm:w-auto">
          Day by day, step by step
        </p>

        <div className="order-2 flex items-center gap-2 sm:order-3">
          <Link
            to={PATH_SETTINGS}
            className={cn(
              buttonVariants({ variant: 'outline' }),
              'border-foreground/70 font-heading text-foreground hover:bg-muted rounded-full px-5 py-1.5 text-lg'
            )}
          >
            Settings
          </Link>

          <UserMenu />
        </div>
      </div>
    </header>
  );
}
