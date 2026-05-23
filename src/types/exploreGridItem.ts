/** Explore-only grid item (Variant B). Not used by production homepage. */

export type ExploreGridSpan = "full" | "half";

export type ExploreFilterId =
  | "featured"
  | "design-systems"
  | "marketplace"
  | "saas"
  | "media-entertainment"
  | "zero-to-one"
  | "ai"
  | "research";

export type ExploreGridItem = {
  id: string;
  company: string;
  title: string;
  image?: string;
  video?: string;
  link: string;
  badges: string[];
  /** Maps card to Figma subnav filter chips */
  filterTags: ExploreFilterId[];
  imageClassName?: string;
};

export type ExploreGridRow =
  | { type: "full"; itemId: string }
  | { type: "pair"; itemIds: [string, string] };
