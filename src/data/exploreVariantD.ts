import type { ExploreGridItem } from "@/types/exploreGridItem";
import { EXPLORE_WORK_ITEMS } from "@/data/exploreWorkItems";

/** Figma Variant D (node 14538:11015) — featured JDP uses taller image ratio. */
export function getExploreItemsForVariantD(): ExploreGridItem[] {
  return EXPLORE_WORK_ITEMS.map((item) =>
    item.id === "jdp"
      ? { ...item, imageAspect: "featured" as const }
      : item,
  );
}
