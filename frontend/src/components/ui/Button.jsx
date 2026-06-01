import { Link } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { classNames } from "../../utils/helpers";

const variants = {
  primary: "bg-emeraldwarm-600 text-white shadow-lift hover:bg-emeraldwarm-700",
  secondary: "bg-white text-navy-900 ring-1 ring-care-200 hover:bg-care-50",
  ghost: "text-navy-700 hover:bg-care-100",
  navy: "bg-navy-900 text-white shadow-lift hover:bg-navy-700"
};

const sizes = {
  sm: "px-3 py-2 text-sm",
  md: "px-4 py-2.5 text-sm",
  lg: "px-5 py-3 text-base"
};

export default function Button({ as = "button", to, variant = "primary", size = "md", loading = false, className, children, disabled, ...props }) {
  const classes = classNames(
    "inline-flex items-center justify-center gap-2 rounded-soft font-semibold transition duration-200 disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    sizes[size],
    className
  );

  if (as === "link" && to) {
    return (
      <Link className={classes} to={to} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} disabled={loading || disabled} {...props}>
      {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
      {children}
    </button>
  );
}
