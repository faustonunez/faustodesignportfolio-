import type { ExploreFilterId, ExploreGridItem } from "@/types/exploreGridItem";

export const EXPLORE_FILTER_OPTIONS: {
  id: ExploreFilterId;
  label: string;
}[] = [
  { id: "featured", label: "Featured" },
  { id: "design-systems", label: "Design Systems" },
  { id: "marketplace", label: "Marketplace" },
  { id: "saas", label: "SaaS" },
  { id: "media-entertainment", label: "Media & Entertainment" },
  { id: "zero-to-one", label: "0 to 1" },
  { id: "ai", label: "AI" },
  { id: "research", label: "Research" },
];

export function itemMatchesFilter(
  item: ExploreGridItem,
  filterId: ExploreFilterId,
): boolean {
  if (filterId === "featured") return true;
  return item.filterTags.includes(filterId);
}

export function collectFilterTagsFromItems(
  items: ExploreGridItem[],
): ExploreFilterId[] {
  const tags = new Set<ExploreFilterId>();
  for (const item of items) {
    for (const tag of item.filterTags) {
      if (tag !== "featured") tags.add(tag);
    }
  }
  return EXPLORE_FILTER_OPTIONS.map((o) => o.id).filter(
    (id) => id === "featured" || tags.has(id),
  );
}
