import { IconAlertCircle } from "@tabler/icons-react";

export const FieldError = ({ id, children }) => (
  <p id={id} role="alert" className="mt-2 flex items-start gap-1.5 text-sm text-red-400">
    <IconAlertCircle size={18} className="mt-px shrink-0" aria-hidden="true" /> {children}
  </p>
);
