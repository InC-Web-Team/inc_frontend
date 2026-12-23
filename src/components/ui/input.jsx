import React from "react";
import { cn } from "../../lib/utils";
import { FieldError } from "./FieldError";

const Input = React.forwardRef(
  ({ className, as: Component = "input", validate, errorMessage, id, ...props }, ref) => {
    // checked once the field has been left, then kept up to date while it is corrected
    const [touched, setTouched] = React.useState(false);
    const error = touched && Boolean(validate) && Boolean(validate(props.value ?? ""));
    const errorId = `${id || props.name}-error`;

    return (
      <div>
        <Component
          id={id}
          ref={ref}
          className={cn("field", Component === "textarea" && "min-h-[220px] resize-y leading-relaxed", className)}
          aria-invalid={error || undefined}
          aria-describedby={error ? errorId : undefined}
          onBlur={() => setTouched(true)}
          {...props}
        />
        {error && <FieldError id={errorId}>{errorMessage}</FieldError>}
      </div>
    );
  }
);

Input.displayName = "Input";

export { Input };
