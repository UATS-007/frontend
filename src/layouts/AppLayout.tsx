import { Link, Outlet } from 'react-router-dom';
import { PATH_HOME } from '../constants/routes';

export function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Link to={PATH_HOME} className="font-heading text-2xl text-primary">
            Header
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        <Outlet />
      </main>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto max-w-5xl px-4 py-3 text-sm text-muted-foreground">
          Footer
        </div>
      </footer>
    </div>
  );
}
