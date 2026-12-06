import { formatMoney } from "../utils";


interface PriceProps {
  price: number;
  originalPrice?: number;
}

const Price = ({ price, originalPrice }: PriceProps) => (
  <span className="flex items-center gap-1 text-sm">
    {originalPrice !== undefined && originalPrice > price && (
      <s className="text-sale">
        <span className="sr-only">Original price </span>
        {formatMoney(originalPrice)}
      </s>
    )}
    <span className="font-semibold text-brand">
      {price === 0 ? 'FREE' : formatMoney(price)}
    </span>
  </span>
);

export default Price;