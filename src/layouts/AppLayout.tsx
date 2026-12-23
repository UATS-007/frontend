import { Link, NavLink, Outlet } from 'react-router-dom';

const DEMO_YEAR = '2026';

export function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-3">
          <Link to="/" className="font-heading text-2xl text-primary">
            Header —
          </Link>
          <nav className="flex flex-wrap gap-3 text-sm">
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink to={`/notebook/${DEMO_YEAR}/month`}>Month</NavLink>
            <NavLink to={`/notebook/${DEMO_YEAR}/day`}>Day</NavLink>
            <NavLink to={`/notebook/${DEMO_YEAR}/goals`}>Goals</NavLink>
            <NavLink to={`/notebook/${DEMO_YEAR}/books`}>Books</NavLink>
            <NavLink to={`/notebook/${DEMO_YEAR}/balance`}>Balance</NavLink>
            <NavLink to={`/notebook/${DEMO_YEAR}/movies-dreams`}>Movies & Dreams</NavLink>
            <NavLink to="/settings">Settings</NavLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        <Outlet />
      </main>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto max-w-5xl px-4 py-3 text-sm text-muted-foreground">Footer —</div>
      </footer>
    </div>
  );
}
