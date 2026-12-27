export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 py-4 text-center sm:flex-row sm:text-left">
        <p className="font-heading text-base text-muted-foreground">
          Записи зберігаються в цьому браузері. Планери 2025 і 2026, книжки,
          фільми й мрії спочатку заповнені прикладами.
        </p>

        <button
          type="button"
          className="shrink-0 rounded-full border border-foreground/70 px-5 py-1.5 font-heading text-base text-foreground transition-colors hover:bg-muted"
        >
          Почати з чистого аркуша
        </button>
      </div>
    </footer>
  );
}
