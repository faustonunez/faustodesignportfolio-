/** Explore-only grid layout config. Not used by production homepage. */

export type ExploreGridSpan = "full" | "half";

export type ExploreGridSlot = {
  cardId: string;
  span: ExploreGridSpan;
};

/** Variant B — Figma reference: mixed full-width and 2-column rows */
export const VARIANT_B_LAYOUT: ExploreGridSlot[] = [
  { cardId: "maya", span: "full" },
  { cardId: "jdp", span: "half" },
  { cardId: "rebrand", span: "half" },
  { cardId: "cloudestate", span: "full" },
  { cardId: "buildbook", span: "full" },
  { cardId: "videoplayer", span: "half" },
  { cardId: "warner", span: "half" },
];

/** Variant C — uniform 2-column grid (placeholder for iteration) */
export const VARIANT_C_LAYOUT: ExploreGridSlot[] = [
  { cardId: "maya", span: "half" },
  { cardId: "jdp", span: "half" },
  { cardId: "rebrand", span: "half" },
  { cardId: "cloudestate", span: "half" },
  { cardId: "buildbook", span: "half" },
  { cardId: "videoplayer", span: "half" },
  { cardId: "warner", span: "half" },
];
