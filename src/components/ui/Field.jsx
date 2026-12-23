import { cn } from "../../lib/utils";
import { validate_isEmpty } from "../forms/utils";
import { Input } from "./input";
import { Label } from "./label";
import { Select } from "./select";

// A labelled input, or a select when options are given. Required fields must not be empty unless they bring their own check.
export const Field = ({ label, id, name = id, required, options, className, validate, errorMessage, hint, ...props }) => {
  const Control = options ? Select : Input;
  return (
    <div className={className}>
      <Label htmlFor={id} required={required}>{label}</Label>
      <Control
        id={id}
        name={name}
        aria-required={required || undefined}
        validate={validate ?? (required && validate_isEmpty.bool)}
        errorMessage={errorMessage ?? validate_isEmpty.message()}
        {...(options && { options })}
        {...props}
      />
      {hint && <p className="mt-2 text-sm tabular-nums text-slate-400">{hint}</p>}
    </div>
  );
};

// A checkbox that can be selected anywhere on its tile
export const CheckTile = ({ children, className, ...props }) => (
  <label className={cn("tile", className)}>
    <input type="checkbox" className="tick" {...props} />
    {children}
  </label>
);

export const FormHeading = ({ title, children }) => (
  <div>
    <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
    <p className="mt-3 max-w-[60ch] text-slate-300">{children}</p>
  </div>
);

export const FormSection = ({ title, children }) => (
  <section className="border-t border-line pt-8">
    <h3 className="mb-6 text-xl font-semibold tracking-tight">{title}</h3>
    <div className="grid gap-x-5 gap-y-7 sm:grid-cols-2">{children}</div>
  </section>
);

export const formClass = "space-y-10 p-5 sm:p-10";
export const actionsClass = "flex justify-between gap-3 border-t border-line pt-8 max-sm:[&>.btn-primary]:flex-1";
