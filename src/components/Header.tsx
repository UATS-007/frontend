import { Link } from 'react-router-dom';

export function Header() {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <Link
          to="/"
          className="font-heading text-3xl text-primary transition-opacity hover:opacity-80"
        >
          Рік за роком
        </Link>

        <p className="order-3 w-full text-center font-heading text-lg text-muted-foreground sm:order-2 sm:w-auto">
          День за днем, крок за кроком
        </p>

        <button
          type="button"
          className="order-2 rounded-full border border-foreground/70 px-5 py-1.5 font-heading text-lg text-foreground transition-colors hover:bg-muted sm:order-3"
        >
          Налаштування
        </button>
      </div>
    </header>
  );
}
