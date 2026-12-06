import type { QuantityStepperProps } from "../types";

const buttonClass =
  'flex size-5 items-center justify-center rounded border border-gray-300 text-sm leading-none ' +
  'enabled:hover:border-brand disabled:cursor-not-allowed disabled:opacity-40';

const QuantityStepper = ({ value, label, onChange, min = 0, max = 10 }: QuantityStepperProps) => (
  <div className="flex items-center gap-2" role="group" aria-label={`Quantity: ${label}`}>
    <button
      type="button"
      className={buttonClass}
      aria-label={`Decrease quantity of ${label}`}
      disabled={value <= min}
      onClick={() => onChange(value - 1)}
    >
      <span aria-hidden="true">−</span>
    </button>

    <span className="min-w-3 text-center text-xs" aria-live="polite">
      {value}
    </span>

    <button
      type="button"
      className={buttonClass}
      aria-label={`Increase quantity of ${label}`}
      disabled={value >= max}
      onClick={() => onChange(value + 1)}
    >
      <span aria-hidden="true">+</span>
    </button>
  </div>
);

export default QuantityStepper;