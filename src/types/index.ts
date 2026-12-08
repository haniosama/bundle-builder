import type { ReactNode } from "react";

export interface AccordionStepProps {
  stepNumber: number;
  totalSteps: number;
  title: string;
  icon: ReactNode;
  selectedCount: number;
  isOpen: boolean;
  onToggle: () => void;
  children: ReactNode;
}
export interface Variant {
  id: string;
  label: string;
  swatch: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  badge?: string;
  price: number; // cents
  originalPrice?: number; // cents
  image: string;
  variants: Variant[];
}
export interface ProductCardProps {
  product: Product;
  activeVariantId: string | null; // null for products with no variants
  quantity: number; // quantity of the ACTIVE variant
  isSelected: boolean; // true if any variant of this product is above 0
  onVariantChange: (variantId: string) => void;
  onQuantityChange: (quantity: number) => void;
  className?: string;
}

export interface QuantityStepperProps {
  value: number;
  label: string;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
}

export interface VariantChipsProps {
  name: string; // groups the radios (use the product id)
  productName: string;
  variants: Variant[];
  activeId: string;
  onChange: (variantId: string) => void;
}
export interface ProductCardProps {
  product: Product;
  activeVariantId: string | null; // null for products with no variants
  quantity: number; // quantity of the ACTIVE variant
  isSelected: boolean; // true if any variant of this product is above 0
  onVariantChange: (variantId: string) => void;
  onQuantityChange: (quantity: number) => void;
}

export interface BundleState {
  quantities: Record<string, number>; // key: "productId:variantId"
  activeVariants: Record<string, string>; // productId -> selected variantId
  openStep: string | null;
}

export type BundleAction =
  | { type: "setQuantity"; key: string; quantity: number }
  | { type: "setVariant"; productId: string; variantId: string }
  | { type: "setOpenStep"; stepId: string | null };

export interface ReviewLine {
  key: string;
  productId: string;
  variantId: string | null;
  group: "cameras" | "sensors" | "accessories";
  name: string;
  variantLabel: string | null;
  image: string;
  price: number; // cents, per unit
  originalPrice: number; // cents, per unit (same as price if not discounted)
  quantity: number;
}

export interface PresetItem {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  quantity: number;
}

export interface PriceProps {
  price: number;
  originalPrice?: number;
  className?: string;
}

export interface ReviewPanelProps {
  lines: ReviewLine[];
  total: number;
  compareTotal: number;
  savings: number;
  onQuantityChange: (key: string, quantity: number) => void;
  onSave?: () => void;
  onCheckout?: () => void;
}