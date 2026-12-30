import { Link } from 'react-router-dom';
import { PATH_LOGIN } from '@/constants/routes';

export function LoginFailedPage() {
  return (
    <section className="mx-auto max-w-4xl text-center">
      <h1 className="font-heading text-4xl font-normal text-primary">Login failed</h1>
      <p className="mt-2 text-muted-foreground">Could not sign in with Google. Try again.</p>
      <Link to={PATH_LOGIN} className="mt-4 inline-block underline">
        Back to Login
      </Link>
    </section>
  );
}
