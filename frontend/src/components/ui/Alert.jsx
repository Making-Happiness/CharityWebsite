import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import { classNames } from "../../utils/helpers";

const styles = {
  info: ["border-navy-100 bg-navy-50 text-navy-700", Info],
  success: ["border-emeraldwarm-100 bg-emeraldwarm-50 text-emeraldwarm-700", CheckCircle2],
  error: ["border-red-200 bg-red-50 text-red-800", AlertCircle]
};

export default function Alert({ children, title, variant = "info", className }) {
  const [style, Icon] = styles[variant];
  return (
    <div className={classNames("rounded-soft border p-4", style, className)} role={variant === "error" ? "alert" : "status"}>
      <div className="flex gap-3">
        <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <div>
          {title ? <p className="font-semibold">{title}</p> : null}
          <div className="text-sm leading-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
