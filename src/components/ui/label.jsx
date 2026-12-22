import { cn } from "../../lib/utils";
import * as LabelPrimitive from "@radix-ui/react-label";
import React from "react";

const Label = React.forwardRef((props, ref) => {
  const { className, required, children, ...otherProps } = props;
  
  return (
    <LabelPrimitive.Root
      ref={ref}
      className={cn(
        "mb-2 block font-medium text-white-100 leading-snug peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
        className
      )}
      {...otherProps}
    >
      {children}
      {required && <span className="ml-1 text-orange-100">*</span>}
    </LabelPrimitive.Root>
  );
});

Label.displayName = LabelPrimitive.Root.displayName;

export { Label };
