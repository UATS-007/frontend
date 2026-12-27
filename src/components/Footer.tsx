import { Button } from './ui/button';

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 py-4 text-center sm:flex-row sm:text-left">
        <p className="font-heading text-base text-muted-foreground">
          Entries are saved in this browser. Planners for 2025 and 2026, books, movies, and dreams
          are pre-filled with sample data.
        </p>

        <Button
          variant="outline"
          className="shrink-0 rounded-full border-foreground/70 px-5 py-1.5 font-heading text-base text-foreground hover:bg-muted"
        >
          Start fresh
        </Button>
      </div>
    </footer>
  );
}
