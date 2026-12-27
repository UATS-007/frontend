import { Link } from 'react-router-dom';
import { PATH_HOME } from '../constants/routes';
import { Button } from './ui/button';

export function Header() {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <Link
          to={PATH_HOME}
          className="font-heading text-3xl text-primary transition-opacity hover:opacity-80"
        >
          Year by Year
        </Link>

        <p className="order-3 w-full text-center font-heading text-lg text-muted-foreground sm:order-2 sm:w-auto">
          Day by day, step by step
        </p>

        <Button
          variant="outline"
          className="order-2 rounded-full border-foreground/70 px-5 py-1.5 font-heading text-lg text-foreground hover:bg-muted sm:order-3"
        >
          Settings
        </Button>
      </div>
    </header>
  );
}