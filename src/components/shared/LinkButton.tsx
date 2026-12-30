import { Link, type LinkProps } from "react-router";

export const LinkButton = ({ children, to, ...props }: LinkProps) => {
  return (
    <Link to={to} className="mt-4 inline-block underline" {...props}>
      {children}
    </Link>
  );
};
