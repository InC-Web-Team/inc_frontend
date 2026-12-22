import React from "react";
import { FieldError } from "./FieldError";

const RadioButton = React.forwardRef(({ options, onChange, errorMessage = "", name, ...props }, ref) => (
  <div className="w-full">
    <div className="flex flex-wrap gap-3">
      {options.map((option, index) => (
        <label
          key={index}
          className="flex min-h-[48px] min-w-[96px] cursor-pointer items-center gap-3 rounded-lg border border-slate-600 bg-black-100 px-4 transition-colors duration-200 hover:border-light-blue has-[:checked]:border-orange-100 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-60"
        >
          <input type="radio" name={name} value={option.value} onChange={onChange} ref={ref} {...props} className="size-4" />
          {option.label}
        </label>
      ))}
    </div>
    {errorMessage && <FieldError>{errorMessage}</FieldError>}
  </div>
));

RadioButton.displayName = "RadioButton";

export { RadioButton };
