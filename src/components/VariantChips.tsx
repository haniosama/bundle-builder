import type { VariantChipsProps } from "../types";

const VariantChips = ({
  name,
  productName,
  variants,
  activeId,
  onChange,
}: VariantChipsProps) => (
  <fieldset className="flex flex-wrap gap-1">
    <legend className="sr-only">Color for {productName}</legend>
    {variants.map((variant) => (
      <label key={variant.id} className="cursor-pointer">
        <input
          type="radio"
          className="peer sr-only"
          name={name}
          value={variant.id}
          checked={variant.id === activeId}
          onChange={() => onChange(variant.id)}
        />
        <span className="flex items-center gap-1 rounded border border-gray-300 px-2 py-1 text-[10px] peer-checked:border-brand peer-focus-visible:ring-2 peer-focus-visible:ring-brand">
          <span
            className="size-3 rounded-full border border-gray-300"
            style={{ backgroundColor: variant.swatch }}
            aria-hidden="true"
          />
          {variant.label}
        </span>
      </label>
    ))}
  </fieldset>
);

export default VariantChips;
