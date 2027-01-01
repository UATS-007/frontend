import { PATH_HOME } from '@/constants/routes';
import { LinkButton } from '@/components/shared/LinkButton';

export function NotFoundPage() {
  return (
    <section>
      <h1 className="font-heading text-primary text-4xl font-semibold">404 Not Found</h1>
      <p className="text-muted-foreground mt-2">The requested page does not exist.</p>
      <LinkButton to={PATH_HOME}>Back to Home</LinkButton>
    </section>
  );
}
