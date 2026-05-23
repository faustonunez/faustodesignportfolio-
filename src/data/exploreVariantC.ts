import type { ExploreGridItem, ExploreGridSpan } from "@/types/exploreGridItem";
import { EXPLORE_WORK_ITEMS } from "@/data/exploreWorkItems";

/** Per-card image ratio in Variant C (Figma node 14551:17782). */
const VARIANT_C_IMAGE_ASPECT: Partial<Record<string, ExploreGridSpan>> = {
  maya: "full",
  rebrand: "full",
  buildbook: "full",
  search: "full",
  cloudestate: "full",
  videoplayer: "full",
  warner: "full",
};

export function getExploreItemsForVariantC(): ExploreGridItem[] {
  return EXPLORE_WORK_ITEMS.map((item) => ({
    ...item,
    imageAspect: VARIANT_C_IMAGE_ASPECT[item.id] ?? item.imageAspect,
  }));
}
