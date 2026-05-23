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
