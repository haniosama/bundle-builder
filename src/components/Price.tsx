import type { PriceProps } from "../types";
import { formatMoney } from "../utils/utils";



const Price = ({ price, originalPrice, className = "" }: PriceProps) => (
  <span className={`flex items-center gap-1 text-sm ${className}`}>
    {originalPrice !== undefined && originalPrice > price && (
      <s className="text-sale">
        <span className="sr-only">Original price </span>
        {formatMoney(originalPrice)}
      </s>
    )}
    <span className="font-semibold text-brand">
      {price === 0 ? "FREE" : formatMoney(price)}
    </span>
  </span>
);

export default Price;
