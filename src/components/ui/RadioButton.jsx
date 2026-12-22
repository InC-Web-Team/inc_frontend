import React from "react";
import { FieldError } from "./FieldError";

const RadioButton = React.forwardRef(({ options, onChange, errorMessage = "", name, id, value, ...props }, ref) => (
  <div className="w-full">
    <div className="flex flex-wrap gap-3">
      {options.map((option, index) => (
        <label
          key={index}
          className="tile min-w-[110px] flex-1"
        >
          <input type="radio" id={index === 0 ? id : undefined} name={name} value={option.value} checked={value === option.value} onChange={onChange} ref={ref} aria-invalid={Boolean(errorMessage) || undefined} {...props} className="tick" />
          {option.label}
        </label>
      ))}
    </div>
    {errorMessage && <FieldError>{errorMessage}</FieldError>}
  </div>
));

RadioButton.displayName = "RadioButton";

export { RadioButton };
