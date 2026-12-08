# Bundle Builder

A responsive security-system bundle builder built with React, TypeScript and Tailwind CSS, implemented from the supplied Figma design.

**Test ID:** 47733

## Features

- Four-step accordion (cameras, plan, sensors, extra protection). Step 1 is open on load, and the "Next" button moves to the following step.
- Data-driven UI: products, steps and review content are rendered from local JSON files, with no per-product markup.
- Variant selection with color chips. Each variant keeps its **own quantity**, and the card's stepper is bound to the currently selected variant.
- Live review panel: every variant with a quantity above zero appears as its own line, and the total, original price and savings recalculate as quantities change.
- Quantity steppers on both the product cards and the review lines, kept in sync through a single shared state.
- "N selected" counter in each step header, counting distinct products (not units).
- "Save my system for later": the configuration is saved in `localStorage` and restored when the page is reloaded or revisited.
- Responsive layouts that follow the Figma frames: stacked on mobile, accordion plus a side review column on tablet, and a wide desktop layout with five cards per row.
- Accessibility: accordion headers are buttons with `aria-expanded`, color chips are radio inputs, steppers have descriptive labels, and focus styles are visible.

## Tech stack

- React 19 and TypeScript
- Vite
- Tailwind CSS
- `react-icons`

## Getting started

Requirements: Node.js 18 or newer.

```bash
npm install
npm run dev
```

Then open the local URL printed in the terminal (usually http://localhost:5173).

Other scripts:

```bash
npm run build     # type-check and build for production
npm run preview   # preview the production build
npm run lint      # run ESLint
```

## Project structure

```
src/
├── App.tsx                  # page layout, connects state to components
├── data/
│   ├── Product.json         # cameras, preset items, plan, shipping, review text
│   └── Step.json            # accordion steps
├── store/
│   └── BundleReducer.ts     # state shape, initial state, reducer
├── types/
│   └── index.ts             # shared TypeScript types
├── utils/
│   ├── pricing.ts           # review lines, totals and savings
│   ├── storage.ts           # save for later (localStorage)
│   └── formatMoney.ts       # cents to "$27.98"
└── components/
    ├── AccordionStep.tsx
    ├── ProductCard.tsx
    ├── VariantChips.tsx
    ├── QuantityStepper.tsx
    ├── Price.tsx
    ├── ReviewPanel.tsx
    └── Cameraicon.tsx
```

## How it works

**State.** A single `useReducer` holds `quantities`, `activeVariants` and `openStep`. Quantities are stored under a `productId:variantId` key, so every variant is tracked separately. The product cards and the review panel both read and write this same state, which is what keeps their steppers in sync.

**Derived data.** Review lines, totals and savings are calculated from the state in `utils/pricing.ts` and are never stored. All prices are integer cents to avoid floating-point errors, and are formatted only when displayed.

**Preset items.** The sensors, accessory, plan and shipping in the review panel are seeded from `Product.json`, so the page loads looking like the design. Their quantities live in the same state as the cameras.

**Persistence.** "Save my system for later" writes a snapshot (quantities, selected colors and the open step) to `localStorage` under the key `bundle-builder:v1`. On load, the snapshot is validated and restored. Unknown products, invalid numbers and corrupted data are ignored and the app falls back to the default system, so bad stored data can never break the page. If the browser blocks storage, the app keeps working and shows a short error message.

**Responsive design.** Tailwind breakpoints switch between three layouts: below `md` everything is stacked; from `md` to `xl` the review panel sits beside the accordion and the cards are horizontal, two per row; from `xl` the cards are five per row and the review panel sits below in two columns.

## Notes and assumptions

- **Totals.** The total is the sum of `unit price x quantity` for every line, plus the plan's monthly price, which matches how the design adds up. The Pan v3 line in the design does not match its card price when the quantity is 2, so the starting total can differ slightly from the number shown in the mockup.
- **Images.** Product images are referenced from `public/images/products/`. The guarantee seal is a styled placeholder.
- **Data source.** A local JSON file is used as the data source. Serving it from an API was not implemented.
- **Selected-chip styling** is intentionally minimal, as the task asked to focus on behavior.