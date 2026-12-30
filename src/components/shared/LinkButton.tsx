import { Link, type LinkProps } from 'react-router-dom';

export const LinkButton = ({ children, to, ...props }: LinkProps) => {
  return (
    <Link to={to} className="mt-4 inline-block cursor-pointer px-1 py-0.5 underline" {...props}>
      {children}
    </Link>
  );
};
