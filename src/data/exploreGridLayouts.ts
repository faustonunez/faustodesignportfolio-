import type { ExploreGridRow, ExploreGridSpan } from "@/types/exploreGridItem";

export type { ExploreGridSpan };

export type ExploreGridSlot = {
  cardId: string;
  span: ExploreGridSpan;
};

/** Variant B rows — Figma Frame159 (node 14551:17518). */
export const VARIANT_B_ROWS: ExploreGridRow[] = [
  { type: "full", itemId: "maya" },
  { type: "pair", itemIds: ["jdp", "rebrand"] },
  { type: "full", itemId: "search" },
  { type: "full", itemId: "cloudestate" },
  { type: "full", itemId: "buildbook" },
  { type: "pair", itemIds: ["videoplayer", "warner"] },
];

/** Variant C rows — Figma Sections (node 14551:17782). */
export const VARIANT_C_ROWS: ExploreGridRow[] = [
  { type: "pair", itemIds: ["jdp", "maya"] },
  { type: "pair", itemIds: ["rebrand", "buildbook"] },
  { type: "pair", itemIds: ["search", "cloudestate"] },
  { type: "row", columns: 3, itemIds: ["videoplayer", "warner"] },
];

/** Variant D rows — Figma Sections (node 14538:11015). */
export const VARIANT_D_ROWS: ExploreGridRow[] = [
  {
    type: "featured-split",
    featuredId: "jdp",
    stackIds: ["maya", "rebrand"],
  },
  { type: "row", columns: 3, itemIds: ["cloudestate", "buildbook", "search"] },
];

/** Sandbox layout for Variant D explore toggle. */
export const VARIANT_D_SANDBOX_ROWS: ExploreGridRow[] = [
  {
    type: "featured-split",
    featuredId: "sandbox-event-parser",
    stackIds: ["sandbox-photography", "sandbox-donut"],
  },
  { type: "row", columns: 3, itemIds: ["sandbox-designers-hub"] },
];
