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
}: ProductCardProps) => {
  const activeVariant = product.variants.find((v) => v.id === activeVariantId);
  const image = activeVariant?.image ?? product.image;
  const alt = activeVariant
    ? `${product.name}, ${activeVariant.label}`
    : product.name;
  const stepperLabel = alt;
  const displayQty = Math.max(quantity, 1);
  return (
    <article
      className={`relative flex flex-col gap-2 rounded-lg border-2 bg-white p-3 ${
        isSelected ? "border-brand" : "border-transparent"
      }`}
    >
      {product.badge && (
        <span className="absolute left-2 top-2 rounded bg-brand px-2 py-0.5 text-[10px] font-semibold text-white">
          {product.badge}
        </span>
      )}

      <img src={image} alt={alt} className="mx-auto h-24 w-24 object-contain" />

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

      <div className="mt-auto flex items-center justify-between pt-2">
        <QuantityStepper
          value={quantity}
          label={stepperLabel}
          onChange={onQuantityChange}
        />
        <Price
          price={product.price * displayQty}
          originalPrice={
            product.originalPrice !== undefined
              ? product.originalPrice * displayQty
              : 1
          }
        />
      </div>
    </article>
  );
};

export default ProductCard;
