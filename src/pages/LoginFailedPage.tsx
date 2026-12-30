import { Link } from 'react-router-dom';
import { PATH_LOGIN } from '@/constants/routes';

export function LoginFailedPage() {
  return (
    <section className="mx-auto max-w-4xl text-center">
      <h1 className="font-heading text-primary text-4xl font-normal">Login failed</h1>
      <p className="text-muted-foreground mt-2">Could not sign in with Google. Try again.</p>
      <Link to={PATH_LOGIN} className="mt-4 inline-block underline">
        Back to Login
      </Link>
    </section>
  );
}
