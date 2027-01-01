import { PATH_LOGIN } from '@/constants/routes';
import { LinkButton } from '@/components/shared/LinkButton';

export function LoginFailedPage() {
  return (
    <section className="mx-auto max-w-4xl text-center">
      <h1 className="font-heading text-primary text-4xl font-semibold">Login failed</h1>
      <p className="text-muted-foreground mt-2">Could not sign in with Google. Please try again</p>

      <LinkButton to={PATH_LOGIN}>Back to Login</LinkButton>
    </section>
  );
}
