import { useState, type ReactNode } from "react";
import { FiBox, FiRadio, FiShield } from "react-icons/fi";

import "./App.css";
import AccordionStep from "./components/AccordionStep";
import ProductCard from "./components/ProductCard";
import { CameraIcon } from "./components/Cameraicon";
import products from "./data/Product.json";
import steps from "./data/Step.json";
import type { Product } from "./types";

const STEP_ICONS: Record<string, ReactNode> = {
  camera: <CameraIcon className="size-5" />,
  shield: <FiShield className="size-5" />,
  sensor: <FiRadio className="size-5" />,
  box: <FiBox className="size-5" />,
};

const cameras = products.cameras as Product[];

const keyOf = (productId: string, variantId: string | null) =>
  `${productId}:${variantId ?? "default"}`;

function App() {
  const [openStep, setOpenStep] = useState<string | null>("cameras");
  const [quantities, setQuantities] = useState<Record<string, number>>(
    products.initialQuantities,
  );
  const [activeVariants, setActiveVariants] = useState<Record<string, string>>(
    () =>
      Object.fromEntries(
        cameras
          .filter((c) => c.variants.length > 0)
          .map((c) => [c.id, c.variants[0].id]),
      ),
  );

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
      {steps.map((step, index) => (
        <AccordionStep
          key={step.id}
          stepNumber={index + 1}
          totalSteps={steps.length}
          title={step.title}
          icon={STEP_ICONS[step.icon]}
          selectedCount={selectedCounts[step.id] ?? 0}
          isOpen={openStep === step.id}
          onToggle={() => setOpenStep(openStep === step.id ? null : step.id)}
        >
          {step.id === "cameras" && (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {cameras.map((camera) => {
                const activeId = activeVariants[camera.id] ?? null;

                return (
                  <ProductCard
                    key={camera.id}
                    product={camera}
                    activeVariantId={activeId}
                    quantity={quantities[keyOf(camera.id, activeId)] ?? 0}
                    isSelected={isProductSelected(camera.id)}
                    onVariantChange={(variantId) =>
                      setActiveVariants((prev) => ({
                        ...prev,
                        [camera.id]: variantId,
                      }))
                    }
                    onQuantityChange={(qty) =>
                      setQuantities((prev) => ({
                        ...prev,
                        [keyOf(camera.id, activeId)]: qty,
                      }))
                    }
                  />
                );
              })}
            </div>
          )}
        </AccordionStep>
      ))}
    </main>
  );
}

export default App;
