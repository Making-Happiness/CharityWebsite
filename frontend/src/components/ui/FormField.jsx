import { forwardRef } from "react";
import { classNames } from "../../utils/helpers";

const fieldClasses = "mt-2 w-full rounded-soft border border-care-200 bg-white px-3 py-3 text-navy-900 shadow-inset transition placeholder:text-navy-500/70 focus:border-emeraldwarm-500";

export const Input = forwardRef(function Input({ label, error, helper, id, className, ...props }, ref) {
  return (
    <label className="block" htmlFor={id}>
      <span className="form-label">{label}</span>
      <input
        id={id}
        ref={ref}
        className={classNames(fieldClasses, error && "border-red-300", className)}
        aria-invalid={Boolean(error)}
        aria-describedby={helper ? `${id}-helper` : undefined}
        {...props}
      />
      {helper ? <p id={`${id}-helper`} className="form-helper">{helper}</p> : null}
      {error ? <p className="form-error">{error}</p> : null}
    </label>
  );
});

export const Select = forwardRef(function Select({ label, error, helper, id, children, className, ...props }, ref) {
  return (
    <label className="block" htmlFor={id}>
      <span className="form-label">{label}</span>
      <select
        id={id}
        ref={ref}
        className={classNames(fieldClasses, error && "border-red-300", className)}
        aria-invalid={Boolean(error)}
        aria-describedby={helper ? `${id}-helper` : undefined}
        {...props}
      >
        {children}
      </select>
      {helper ? <p id={`${id}-helper`} className="form-helper">{helper}</p> : null}
      {error ? <p className="form-error">{error}</p> : null}
    </label>
  );
});

export const TextArea = forwardRef(function TextArea({ label, error, helper, id, className, ...props }, ref) {
  return (
    <label className="block" htmlFor={id}>
      <span className="form-label">{label}</span>
      <textarea
        id={id}
        ref={ref}
        className={classNames(fieldClasses, "min-h-32 resize-y", error && "border-red-300", className)}
        aria-invalid={Boolean(error)}
        aria-describedby={helper ? `${id}-helper` : undefined}
        {...props}
      />
      {helper ? <p id={`${id}-helper`} className="form-helper">{helper}</p> : null}
      {error ? <p className="form-error">{error}</p> : null}
    </label>
  );
});
