import products from "../data/Product.json";
import type { BundleState, PresetItem, Product, ReviewLine } from "../types";
import { keyOf } from "../store/BundleReducer";



const cameras = products.cameras as Product[];
const sensors = products.preset.sensors as PresetItem[];
const accessories = products.preset.accessories as PresetItem[];

/** One line for every product variant with a quantity above 0. */
export function getReviewLines(state: BundleState): ReviewLine[] {
  const lines: ReviewLine[] = [];

  for (const camera of cameras) {
    const variants = camera.variants.length > 0 ? camera.variants : [null];
    for (const variant of variants) {
      const key = keyOf(camera.id, variant?.id ?? null);
      const quantity = state.quantities[key] ?? 0;
      if (quantity <= 0) continue;
      lines.push({
        key,
        productId: camera.id,
        variantId: variant?.id ?? null,
        group: "cameras",
        name: camera.name,
        variantLabel: variant?.label ?? null,
        image: variant?.image ?? camera.image,
        price: camera.price,
        originalPrice: camera.originalPrice ?? camera.price,
        quantity,
      });
    }
  }

  const presets = [
    ...sensors.map((item) => ({ item, group: "sensors" as const })),
    ...accessories.map((item) => ({ item, group: "accessories" as const })),
  ];

  for (const { item, group } of presets) {
    const key = keyOf(item.id, null);
    const quantity = state.quantities[key] ?? 0;
    if (quantity <= 0) continue;
    lines.push({
      key,
      productId: item.id,
      variantId: null,
      group,
      name: item.name,
      variantLabel: null,
      image: item.image,
      price: item.price,
      originalPrice: item.originalPrice ?? item.price,
      quantity,
    });
  }

  return lines;
}

export function getSummary(state: BundleState) {
  const lines = getReviewLines(state);
  const { plan } = products.preset;

  const linesTotal = lines.reduce((sum, l) => sum + l.price * l.quantity, 0);
  const linesCompare = lines.reduce(
    (sum, l) => sum + l.originalPrice * l.quantity,
    0,
  );

  // Matches the design: the plan's monthly price is part of the total.
  const total = linesTotal + plan.monthlyPrice;
  const compareTotal = linesCompare + plan.originalMonthlyPrice;

  return { lines, total, compareTotal, savings: compareTotal - total };
}