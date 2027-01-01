import { Link, type LinkProps } from 'react-router-dom';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export const LinkButton = ({ children, to, className, ...props }: LinkProps) => {
  return (
    <Link
      to={to}
      className={cn(
        buttonVariants({ variant: 'outline' }),
        'border-foreground/70 text-foreground hover:bg-muted mt-4 rounded-full px-5 py-1.5 text-sm',
        className
      )}
      {...props}
    >
      {children}
    </Link>
  );
};
