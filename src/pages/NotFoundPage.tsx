import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section>
      <h1>404 Not Found</h1>
      <p className="mt-2 text-muted-foreground">The requested page does not exist.</p>
      <Link to="{PATH_HOME}" className="mt-4 inline-block underline">
        Back to Home
      </Link>
    </section>
  );
}
