import products from "../data/Product.json";
import type { BundleAction, BundleState, Product } from "../types";



export const MAX_QTY = 10;

export const keyOf = (productId: string, variantId: string | null) =>
  `${productId}:${variantId ?? "default"}`;

const cameras = products.cameras as Product[];

// The sensors and accessories in the review panel live in the same quantities object.
const presetQuantities = Object.fromEntries(
  [...products.preset.sensors, ...products.preset.accessories].map((item) => [
    keyOf(item.id, null),
    item.quantity,
  ]),
);

export const createInitialState = (): BundleState => ({
  quantities: { ...products.initialQuantities, ...presetQuantities },
  activeVariants: Object.fromEntries(
    cameras
      .filter((c) => c.variants.length > 0)
      .map((c) => [c.id, c.variants[0].id]),
  ),
  openStep: "cameras",
});

export function bundleReducer(state: BundleState, action: BundleAction): BundleState {
  switch (action.type) {
    case "setQuantity":
      return {
        ...state,
        quantities: {
          ...state.quantities,
          [action.key]: Math.max(0, Math.min(MAX_QTY, action.quantity)),
        },
      };
    case "setVariant":
      return {
        ...state,
        activeVariants: { ...state.activeVariants, [action.productId]: action.variantId },
      };
    case "setOpenStep":
      return { ...state, openStep: action.stepId };
    default:
      return state;
  }
}