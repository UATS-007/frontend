import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section>
      <h1>404 Not Found</h1>
      <p className="text-muted-foreground mt-2">The requested page does not exist.</p>
      <Link to="/" className="mt-4 inline-block underline">
        Back to Home
      </Link>
    </section>
  );
}
