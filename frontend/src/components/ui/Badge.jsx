import { classNames } from "../../utils/helpers";

const variants = {
  emerald: "bg-emeraldwarm-50 text-emeraldwarm-700 ring-emeraldwarm-100",
  navy: "bg-navy-50 text-navy-700 ring-navy-100",
  slate: "bg-care-100 text-navy-700 ring-care-200"
};

export default function Badge({ children, variant = "emerald", className }) {
  return (
    <span className={classNames("inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1", variants[variant], className)}>
      {children}
    </span>
  );
}
