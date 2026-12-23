import { cn } from "../../lib/utils";

// The label of a fact, with its icon. Every icon of this kind has the same size, line and colour.
export const FactLabel = ({ Icon, children, className }) => (
  <dt className={cn("flex items-center gap-2 text-sm text-slate-400", className)}>
    <Icon size={18} stroke={1.75} className="shrink-0 text-orange-100" aria-hidden="true" />
    {children}
  </dt>
);
