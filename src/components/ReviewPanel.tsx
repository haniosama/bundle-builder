import products from "../data/Product.json";
import type { ReviewLine } from "../types";
import { formatMoney } from "../utils/utils";
import Price from "./Price";
import QuantityStepper from "./QuantityStepper";

interface ReviewPanelProps {
  lines: ReviewLine[];
  total: number;
  compareTotal: number;
  savings: number;
  onQuantityChange: (key: string, quantity: number) => void;
  onSave?: () => void;
  onCheckout?: () => void;
  saveStatus?: "idle" | "saved" | "error";
}

const GROUPS: { id: ReviewLine["group"]; label: string }[] = [
  { id: "cameras", label: "Cameras" },
  { id: "sensors", label: "Sensors" },
  { id: "accessories", label: "Accessories" },
];

const { plan, shipping } = products.preset;
const { review } = products;

const ReviewPanel = ({
  lines,
  total,
  compareTotal,
  savings,
  onQuantityChange,
  onSave,
  onCheckout,
  saveStatus = "idle",
}: ReviewPanelProps) => {
  return (
    <section
      aria-labelledby="review-title"
      className="grid gap-8 rounded-lg bg-brand-light p-6 xl:grid-cols-2"
    >
      {/* Left: the lines */}
      <div>
        <p className="mb-2 hidden text-[10px] uppercase tracking-wider text-gray-500 md:block xl:hidden">
          Review
        </p>
        <h2 id="review-title" className="text-xl font-semibold text-gray-900">
          {review.title}
        </h2>
        <p className="mt-1 max-w-sm text-xs text-gray-600">{review.subtitle}</p>

        {lines.length === 0 && (
          <p className="mt-6 text-sm text-gray-600">
            Your system is empty. Add a camera to start.
          </p>
        )}

        {GROUPS.map(({ id, label }) => {
          const groupLines = lines.filter((line) => line.group === id);
          if (groupLines.length === 0) return null;

          return (
            <div key={id} className="mt-5 border-t border-gray-300 pt-2">
              <h3 className="text-[10px] uppercase tracking-wider text-gray-500">
                {label}
              </h3>
              <ul>
                {groupLines.map((line) => {
                  const itemLabel = line.variantLabel
                    ? `${line.name}, ${line.variantLabel}`
                    : line.name;

                  return (
                    <li key={line.key} className="flex items-center gap-3 py-2">
                      <img
                        src={line.image}
                        alt=""
                        className="size-8 shrink-0 object-contain"
                      />
                      <span className="flex-1 text-sm text-gray-900">
                        {line.name}
                        {line.variantLabel && (
                          <span className="text-gray-500">
                            {" "}
                            · {line.variantLabel}
                          </span>
                        )}
                      </span>
                      <QuantityStepper
                        value={line.quantity}
                        label={itemLabel}
                        onChange={(quantity) =>
                          onQuantityChange(line.key, quantity)
                        }
                      />
                      <Price
                        price={line.price * line.quantity}
                        originalPrice={
                          line.originalPrice > line.price
                            ? line.originalPrice * line.quantity
                            : undefined
                        }
                        className="md:max-xl:flex-col md:max-xl:items-end md:max-xl:gap-0"
                      />
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}

        {/* Plan */}
        <div className="mt-3 border-t border-gray-300 pt-2">
          <h3 className="text-[10px] uppercase tracking-wider text-gray-500">
            Plan
          </h3>
          <div className="flex items-center justify-between py-2 text-sm">
            <span className="font-semibold text-brand">{plan.name}</span>
            <span className="flex items-center gap-1 md:max-xl:flex-col md:max-xl:items-end md:max-xl:gap-0">
              <s className="text-gray-500">
                {formatMoney(plan.originalMonthlyPrice)}/mo
              </s>
              <span className="font-semibold text-brand">
                {formatMoney(plan.monthlyPrice)}/mo
              </span>
            </span>
          </div>
        </div>

        {/* Shipping */}
        <div className="flex items-center justify-between border-t border-gray-300 py-3 text-sm">
          <span className="text-gray-900">{shipping.name}</span>
          <Price
            price={shipping.price}
            originalPrice={shipping.originalPrice}
            className="md:max-xl:flex-col md:max-xl:items-end md:max-xl:gap-0"
          />
        </div>
      </div>

      {/* Right: guarantee, total, checkout */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-4 md:max-xl:flex-row md:max-xl:items-center md:max-xl:justify-between">
          {/* Seal (+ text on desktop) */}
          <div className="flex items-center gap-4">
            <div
              aria-hidden="true"
              className="flex size-20 shrink-0 items-center justify-center rounded-full bg-brand text-center text-[10px] font-bold leading-tight text-white"
            >
              100% satisfaction guarantee
            </div>
            <div className="md:max-xl:hidden">
              <h3 className="text-sm font-semibold text-gray-900">
                {review.guarantee.title}
              </h3>
              <p className="mt-1 text-xs text-gray-600">
                {review.guarantee.text}
              </p>
            </div>
          </div>

          {/* Financing pill + totals */}
          <div className="flex items-center justify-end gap-3 md:max-xl:flex-col md:max-xl:items-end md:max-xl:gap-1">
            <span className="rounded bg-brand px-2 py-1 text-[10px] text-white">
              {review.financingLabel}
            </span>
            <span className="flex items-baseline gap-2">
              {compareTotal > total && (
                <s className="text-sm text-gray-500">
                  <span className="sr-only">Original total </span>
                  {formatMoney(compareTotal)}
                </s>
              )}
              <span
                className="text-2xl font-bold text-brand"
                aria-live="polite"
              >
                {formatMoney(total)}
              </span>
            </span>
          </div>
        </div>

        {savings > 0 && (
          <p className="text-center text-xs font-medium text-save xl:text-right">
            Congrats! You're saving {formatMoney(savings)} on your security
            bundle!
          </p>
        )}

        <button
          type="button"
          onClick={onCheckout}
          disabled={lines.length === 0}
          className="rounded-md bg-brand py-3 text-sm font-semibold text-white hover:opacity-90 focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {review.checkoutLabel}
        </button>

        <button
          type="button"
          onClick={onSave}
          className="mx-auto text-xs text-brand underline hover:no-underline"
        >
          {review.saveLabel}
        </button>

        <p
          role="status"
          className={`min-h-4 text-center text-xs ${
            saveStatus === "error" ? "text-sale" : "text-save"
          }`}
        >
          {saveStatus === "saved" && "Your system was saved."}
          {saveStatus === "error" &&
            "Couldn't save. Browser storage may be blocked."}
        </p>
      </div>
    </section>
  );
};

export default ReviewPanel;
