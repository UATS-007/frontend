import { PATH_LOGIN } from '@/constants/routes';
import { LinkButton } from '@/components/shared/LinkButton';

export function LoginFailedPage() {
  return (
    <section className="mx-auto max-w-4xl text-center">
      <h1 className="font-heading text-primary text-4xl font-normal">Login failed</h1>
      <p className="text-muted-foreground mt-2">Could not sign in with Google. Try again.</p>

      <LinkButton to={PATH_LOGIN}>Back to Login</LinkButton>
    </section>
  );
}

//useQuery, rtkQuery
