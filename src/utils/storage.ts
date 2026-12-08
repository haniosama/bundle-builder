import products from "../data/Product.json";
import steps from "../data/Step.json";
import type { BundleState, Product } from "../types";
import {
  MAX_QTY,
  createInitialState,
  keyOf,
} from "../store/BundleReducer";

// Bump the version if the saved shape ever changes. Old snapshots are then ignored.
export const STORAGE_KEY = "bundle-builder:v1";
const VERSION = 1;

const cameras = products.cameras as Product[];

// Every quantity key the app knows about. Anything else in a snapshot is dropped.
const validKeys = new Set<string>([
  ...cameras.flatMap((camera) =>
    camera.variants.length > 0
      ? camera.variants.map((variant) => keyOf(camera.id, variant.id))
      : [keyOf(camera.id, null)],
  ),
  ...[...products.preset.sensors, ...products.preset.accessories].map((item) =>
    keyOf(item.id, null),
  ),
]);

const stepIds = new Set(steps.map((step) => step.id));

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

export function serialize(state: BundleState): string {
  return JSON.stringify({
    version: VERSION,
    quantities: state.quantities,
    activeVariants: state.activeVariants,
    openStep: state.openStep,
  });
}

/**
 * Turns untrusted text into a valid state, or null if it can't be trusted.
 * Bad or unknown entries are skipped so corrupted data can never break the app.
 */
export function parseSnapshot(text: string): BundleState | null {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return null;
  }
  if (!isRecord(raw) || raw.version !== VERSION) return null;

  const base = createInitialState();

  // A missing key means quantity 0, so a saved "0" (or removed line) is restored as empty.
  const quantities: Record<string, number> = {};
  if (isRecord(raw.quantities)) {
    for (const [key, value] of Object.entries(raw.quantities)) {
      if (
        validKeys.has(key) &&
        typeof value === "number" &&
        Number.isInteger(value) &&
        value > 0 &&
        value <= MAX_QTY
      ) {
        quantities[key] = value;
      }
    }
  }

  const activeVariants = { ...base.activeVariants };
  if (isRecord(raw.activeVariants)) {
    for (const camera of cameras) {
      const saved = raw.activeVariants[camera.id];
      if (
        typeof saved === "string" &&
        camera.variants.some((variant) => variant.id === saved)
      ) {
        activeVariants[camera.id] = saved;
      }
    }
  }

  const openStep =
    raw.openStep === null
      ? null
      : typeof raw.openStep === "string" && stepIds.has(raw.openStep)
        ? raw.openStep
        : base.openStep;

  return { quantities, activeVariants, openStep };
}

/** Returns the saved state, or null if nothing valid is stored (or storage is blocked). */
export function loadState(): BundleState | null {
  try {
    const text = window.localStorage.getItem(STORAGE_KEY);
    return text ? parseSnapshot(text) : null;
  } catch {
    return null;
  }
}

/** Returns true if the snapshot was written. */
export function saveState(state: BundleState): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, serialize(state));
    return true;
  } catch {
    return false;
  }
}
