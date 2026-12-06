import { useId, type ReactNode } from "react";
import { FiChevronDown } from "react-icons/fi";
import type { AccordionStepProps } from "../types";



const AccordionStep = ({
  stepNumber,
  totalSteps,
  title,
  icon,
  selectedCount,
  isOpen,
  onToggle,
  children,
}: AccordionStepProps) => {
  const id = useId();
  const triggerId = `${id}-trigger`;
  const panelId = `${id}-panel`;

  return (
    <section
      className={`border-b border-gray-300 ${isOpen ? "rounded-lg bg-brand-light" : ""}`}
    >
      <h2>
        <button
          id={triggerId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full flex-col text-left"
        >
          <span className="px-4 pt-3 pb-1 text-[10px] uppercase tracking-wider text-gray-500">
            Step {stepNumber} of {totalSteps}
          </span>

          <span className="flex items-center gap-3 border-t border-gray-300 px-4 py-3">
            <span className="text-gray-600">{icon}</span>
            <span className="flex-1 text-lg font-semibold text-gray-900">
              {title}
            </span>
            <span className="text-xs text-brand">{selectedCount} selected</span>
            <FiChevronDown
              aria-hidden="true"
              className={`size-3 text-brand transition-transform ${isOpen ? "rotate-180" : ""}`}
            />
          </span>
        </button>
      </h2>

      <div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        inert={!isOpen}
        className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-4 pb-4">{children}</div>
        </div>
      </div>
    </section>
  );
};

export default AccordionStep;
