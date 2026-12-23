import React from "react";
import { IconChevronDown } from "@tabler/icons-react";
import { cn } from "../../lib/utils";
import { FieldError } from "./FieldError";

const Select = React.forwardRef(({ options, validate, errorMessage, className, id, ...props }, ref) => {
  const [touched, setTouched] = React.useState(false);
  const error = touched && Boolean(validate) && Boolean(validate(props.value ?? ""));
  const errorId = `${id || props.name}-error`;

  return (
    <div>
      <div className="relative">
        <select
          id={id}
          ref={ref}
          className={cn("field cursor-pointer appearance-none truncate pr-11", className)}
          aria-invalid={error || undefined}
          aria-describedby={error ? errorId : undefined}
          onBlur={() => setTouched(true)}
          {...props}
        >
          {options.map((option, index) => (
            <option key={index} value={option.value}>{option.label}</option>
          ))}
        </select>
        <IconChevronDown size={20} aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-300" />
      </div>
      {error && <FieldError id={errorId}>{errorMessage}</FieldError>}
    </div>
  );
});

Select.displayName = "Select";

export { Select };
