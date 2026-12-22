import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import { cn } from "../../lib/utils";

const FormButton = ({ loading, onClick, isPrev, text, className, isDisabled }) => (
  <button
    type={isPrev ? "button" : "submit"}
    className={cn("btn min-w-[130px]", isPrev ? "btn-outline" : "btn-primary", className)}
    disabled={loading || isDisabled}
    aria-busy={loading || undefined}
    onClick={onClick}
  >
    {loading ? (
      "Please wait…"
    ) : isPrev ? (
      <><IconArrowLeft size={20} aria-hidden="true" /> {text || "Back"}</>
    ) : (
      text || <>Continue <IconArrowRight size={20} aria-hidden="true" /></>
    )}
  </button>
);

export default FormButton;
