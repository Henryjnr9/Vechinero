import { Link } from "react-router";

const variantClasses = {
  green: "bg-brand text-white hover:bg-brand-hover",
  white: "bg-surface text-brand hover:bg-surface-muted",
};

export default function Button({
  children,
  variant = "green",
  to,
  href,
  type = "button",
  className = "",
  ...props
}) {
  const baseClasses =
    "inline-flex items-center justify-center gap-[10px] rounded-ui px-8 py-5 font-sans text-base font-normal transition-colors duration-200 sm:px-10 sm:py-6 sm:text-[20px] lg:px-[54px] lg:py-[32px] lg:text-[24px] lg:leading-[30px]";

  const classes = `${baseClasses} ${variantClasses[variant] || variantClasses.green} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
