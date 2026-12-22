import React from "react";
import { cn } from "../../lib/utils";
import { FieldError } from "./FieldError";

const Input = React.forwardRef(
  ({ className, as: Component = "input", validate, errorMessage, id, ...props }, ref) => {
    const [error, setError] = React.useState(false);
    const errorId = `${id || props.name}-error`;

    return (
      <div>
        <Component
          id={id}
          ref={ref}
          className={cn("field", Component === "textarea" && "min-h-[220px] resize-y leading-relaxed", className)}
          aria-invalid={error || undefined}
          aria-describedby={error ? errorId : undefined}
          onBlur={(e) => validate && setError(Boolean(validate(e.target.value)))}
          {...props}
        />
        {error && <FieldError id={errorId}>{errorMessage}</FieldError>}
      </div>
    );
  }
);

Input.displayName = "Input";

export { Input };
