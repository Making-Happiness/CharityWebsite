import { classNames } from "../../utils/helpers";

export default function Card({ children, className, as: Component = "div", ...props }) {
  return (
    <Component className={classNames("rounded-soft border border-care-200/90 bg-white/92 p-5 shadow-lift shadow-navy-900/5 ring-1 ring-white/70 transition duration-200 hover:-translate-y-0.5 hover:shadow-soft", className)} {...props}>
      {children}
    </Component>
  );
}
