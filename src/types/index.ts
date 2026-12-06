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

export interface QuantityStepperProps {
  value: number;
  label: string;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
}

export interface VariantChipsProps {
  name: string;               // groups the radios (use the product id)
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