import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { IconChevronDown } from "@tabler/icons-react";

const AccordionContext = React.createContext({});
const useAccordion = () => React.useContext(AccordionContext);


export function Accordion({ children, multiple, defaultIndex }) {
	const [activeIndex, setActiveIndex] = React.useState(
		multiple ? [defaultIndex] : defaultIndex
	);

	function onChangeIndex(index) {
		setActiveIndex((currentActiveIndex) => {
			if (!multiple) {
				return index === activeIndex ? -1 : index;
			}

			if (currentActiveIndex.includes(index)) {
				return currentActiveIndex.filter((i) => i !== index);
			}

			return currentActiveIndex.concat(index);
		});
	}

	return React.Children.map(children, (child, index) => {
		const isActive =
			multiple && Array.isArray(activeIndex)
				? activeIndex.includes(index)
				: activeIndex === index;

		return (
			<AccordionContext.Provider value={{ isActive, index, onChangeIndex }}>
				{child}
			</AccordionContext.Provider>
		);
	});
}

export function AccordionItem({ children }) {
  return <div className="w-full border-t border-slate-800 last:border-b">{children}</div>;
}

export function AccordionHeader({ children }) {
  const { isActive, index, onChangeIndex } = useAccordion();

  return (
    <button
      type="button"
      aria-expanded={isActive}
      className="flex w-full items-center justify-between gap-4 py-4 text-left font-medium transition-colors duration-200 hover:text-orange-100"
      onClick={() => onChangeIndex(index)}
    >
      <span className="min-w-0 flex-1 break-words">{children}</span>
      <IconChevronDown
        size={20}
        aria-hidden="true"
        className={`shrink-0 text-light-blue transition-transform duration-300 ${isActive ? 'rotate-180' : ''}`}
      />
    </button>
  );
}

export function AccordionPanel({ children }) {
  const { isActive } = useAccordion();

  return (
    <AnimatePresence initial={false}>
      {isActive && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <div className="max-w-[70ch] pb-5 leading-relaxed text-slate-300">{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
