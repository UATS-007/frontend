import { Button } from './ui/button';

export function Footer() {
  return (
    <footer className="border-border bg-card border-t">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 py-4 text-center sm:flex-row sm:text-left">
        <p className="text-muted-foreground text-sm">
          Entries are saved in this browser. Planners for 2025 and 2026, books, movies, and dreams
          are pre-filled with sample data.
        </p>

        <Button
          variant="outline"
          className="border-foreground/70 text-foreground hover:bg-muted shrink-0 rounded-full px-5 py-1.5 text-sm"
        >
          Start fresh
        </Button>
      </div>
    </footer>
  );
}
