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

/** Variant D3 — Maya featured + JDP/Rebrand stack, then 3-col row (6 homepage projects). */
export const VARIANT_D3_ROWS: ExploreGridRow[] = [
  {
    type: "featured-split",
    featuredId: "maya",
    stackIds: ["jdp", "rebrand"],
  },
  { type: "row", columns: 3, itemIds: ["cloudestate", "buildbook", "warner"] },
];

/** Variant D4 — featured hero, 3-col row, asymmetric 2-col row (6 homepage projects). */
export const VARIANT_D4_ROWS: ExploreGridRow[] = [
  { type: "featured-hero", itemId: "maya" },
  { type: "row", columns: 3, itemIds: ["jdp", "rebrand", "cloudestate"] },
  {
    type: "asymmetric-pair",
    itemIds: ["buildbook", "warner"],
    ratio: [1.4, 1],
  },
];

/** Archive work — 3-column grid for all 7 production projects. */
export const VARIANT_ARCHIVE_WORK_ROWS: ExploreGridRow[] = [
  { type: "row", columns: 3, itemIds: ["maya", "jdp", "rebrand"] },
  { type: "row", columns: 3, itemIds: ["cloudestate", "buildbook", "videoplayer"] },
  { type: "row", columns: 3, itemIds: ["warner"] },
];

/** Archive sandbox — 3-column grid for lab experiments. */
export const VARIANT_ARCHIVE_SANDBOX_ROWS: ExploreGridRow[] = [
  {
    type: "row",
    columns: 3,
    itemIds: ["sandbox-event-parser", "sandbox-photography", "sandbox-donut"],
  },
  { type: "row", columns: 3, itemIds: ["sandbox-designers-hub"] },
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
