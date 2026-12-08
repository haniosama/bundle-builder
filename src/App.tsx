import { useReducer, useState, type ReactNode } from "react";
import { FiBox, FiRadio, FiShield } from "react-icons/fi";

import AccordionStep from "./components/AccordionStep";
import ProductCard from "./components/ProductCard";
import ReviewPanel from "./components/ReviewPanel";
import { CameraIcon } from "./components/Cameraicon";
import products from "./data/Product.json";
import steps from "./data/Step.json";
import type { Product } from "./types";
import {
  bundleReducer,
  createInitialState,
  keyOf,
} from "./store/BundleReducer";
import { getSummary } from "./utils/pricing";
import { loadState, saveState, serialize } from "./utils/storage";

const STEP_ICONS: Record<string, ReactNode> = {
  camera: <CameraIcon className="size-5" />,
  shield: <FiShield className="size-5" />,
  sensor: <FiRadio className="size-5" />,
  box: <FiBox className="size-5" />,
};

const cameras = products.cameras as Product[];

// On tablet the grid has 2 columns: if the last card is alone on its row, center it.
const centerLastOnTablet =
  "sm:max-xl:col-span-2 sm:max-xl:mx-auto sm:max-xl:w-1/2";

function App() {
  // Start from the saved system if there is one, otherwise from the design's defaults.
  const [state, dispatch] = useReducer(
    bundleReducer,
    undefined,
    () => loadState() ?? createInitialState(),
  );
  const { openStep, quantities, activeVariants } = state;
  const summary = getSummary(state);

  // "Saved" is shown only while the current configuration matches what was saved.
  const [lastSave, setLastSave] = useState<{
    snapshot: string;
    ok: boolean;
  } | null>(null);
  const saveStatus =
    lastSave && lastSave.snapshot === serialize(state)
      ? lastSave.ok
        ? "saved"
        : "error"
      : "idle";
  const handleSave = () =>
    setLastSave({ snapshot: serialize(state), ok: saveState(state) });

  const isProductSelected = (productId: string) =>
    Object.entries(quantities).some(
      ([key, qty]) => key.startsWith(`${productId}:`) && qty > 0,
    );

  const selectedCounts: Record<string, number> = {
    cameras: cameras.filter((c) => isProductSelected(c.id)).length,
    plan: 1,
    sensors: products.preset.sensors.length,
    extras: products.preset.accessories.length,
  };

  return (
    <main className="mx-auto max-w-7xl p-4">
      <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_320px] md:items-start xl:grid-cols-1">
        <div>
          {steps.map((step, index) => (
            <AccordionStep
              key={step.id}
              stepNumber={index + 1}
              totalSteps={steps.length}
              title={step.title}
              icon={STEP_ICONS[step.icon]}
              selectedCount={selectedCounts[step.id] ?? 0}
              isOpen={openStep === step.id}
              onToggle={() =>
                dispatch({
                  type: "setOpenStep",
                  stepId: openStep === step.id ? null : step.id,
                })
              }
            >
              {step.id === "cameras" && (
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
                  {cameras.map((camera, cameraIndex) => {
                    const activeId = activeVariants[camera.id] ?? null;
                    const isLastAlone =
                      cameraIndex === cameras.length - 1 &&
                      cameras.length % 2 === 1;

                    return (
                      <ProductCard
                        key={camera.id}
                        className={isLastAlone ? centerLastOnTablet : ""}
                        product={camera}
                        activeVariantId={activeId}
                        quantity={quantities[keyOf(camera.id, activeId)] ?? 0}
                        isSelected={isProductSelected(camera.id)}
                        onVariantChange={(variantId) =>
                          dispatch({
                            type: "setVariant",
                            productId: camera.id,
                            variantId,
                          })
                        }
                        onQuantityChange={(quantity) =>
                          dispatch({
                            type: "setQuantity",
                            key: keyOf(camera.id, activeId),
                            quantity,
                          })
                        }
                      />
                    );
                  })}
                </div>
              )}

              {step.nextLabel && step.nextStepId && (
                <div className="mt-4 flex justify-center">
                  <button
                    type="button"
                    onClick={() =>
                      dispatch({
                        type: "setOpenStep",
                        stepId: step.nextStepId,
                      })
                    }
                    className="rounded-md border border-brand px-6 py-2 text-sm font-medium text-brand hover:bg-white focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    {step.nextLabel}
                  </button>
                </div>
              )}
            </AccordionStep>
          ))}
        </div>

        <ReviewPanel
          lines={summary.lines}
          total={summary.total}
          compareTotal={summary.compareTotal}
          savings={summary.savings}
          onQuantityChange={(key, quantity) =>
            dispatch({ type: "setQuantity", key, quantity })
          }
          onSave={handleSave}
          saveStatus={saveStatus}
        />
      </div>
    </main>
  );
}

export default App;
