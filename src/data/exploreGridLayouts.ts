import type { ExploreGridRow } from "@/types/exploreGridItem";

/** Variant B rows — matches Figma Frame159 modular pattern (7 work cards). */
export const VARIANT_B_ROWS: ExploreGridRow[] = [
  { type: "full", itemId: "maya" },
  { type: "pair", itemIds: ["jdp", "rebrand"] },
  { type: "full", itemId: "cloudestate" },
  { type: "full", itemId: "buildbook" },
  { type: "pair", itemIds: ["videoplayer", "warner"] },
];

/** Variant C — uniform 2-column (placeholder) */
export type ExploreGridSpan = "full" | "half";

export type ExploreGridSlot = {
  cardId: string;
  span: ExploreGridSpan;
};

export const VARIANT_C_LAYOUT: ExploreGridSlot[] = [
  { cardId: "maya", span: "half" },
  { cardId: "jdp", span: "half" },
  { cardId: "rebrand", span: "half" },
  { cardId: "cloudestate", span: "half" },
  { cardId: "buildbook", span: "half" },
  { cardId: "videoplayer", span: "half" },
  { cardId: "warner", span: "half" },
];
