import type { Product, ProductCardProps } from "../types";
import Price from "./Price";
import QuantityStepper from "./QuantityStepper";
import VariantChips from "./VariantChips";


const ProductCard = ({
  product,
  activeVariantId,
  quantity,
  isSelected,
  onVariantChange,
  onQuantityChange,
  className = "",
}: ProductCardProps) => {
  const activeVariant = product.variants.find((v) => v.id === activeVariantId);
  const image = activeVariant?.image ?? product.image;
  const alt = activeVariant
    ? `${product.name}, ${activeVariant.label}`
    : product.name;

  return (
    <article
      className={`relative flex flex-col gap-3 rounded-lg border-2 bg-white p-3 md:max-xl:flex-row md:max-xl:items-center ${
        isSelected ? "border-brand" : "border-transparent"
      } ${className}`}
    >
      {product.badge && (
        <span className="absolute left-2 top-2 rounded bg-brand px-2 py-0.5 text-[10px] font-semibold text-white">
          {product.badge}
        </span>
      )}

      <img
        src={image}
        alt={alt}
        className="mx-auto h-24 w-24 shrink-0 object-contain md:max-xl:mx-0 md:max-xl:h-28 md:max-xl:w-28"
      />

      <div className="flex flex-1 flex-col gap-2">
        <h3 className="text-sm font-semibold text-gray-900">{product.name}</h3>

        <p className="text-xs text-gray-600">{product.description}</p>

        {product.variants.length > 0 && activeVariantId && (
          <VariantChips
            name={`variant-${product.id}`}
            productName={product.name}
            variants={product.variants}
            activeId={activeVariantId}
            onChange={onVariantChange}
          />
        )}

        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <QuantityStepper
            value={quantity}
            label={alt}
            onChange={onQuantityChange}
          />
          <Price
            price={product.price}
            originalPrice={product.originalPrice}
            className="md:max-xl:flex-col md:max-xl:items-end md:max-xl:gap-0"
          />
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
