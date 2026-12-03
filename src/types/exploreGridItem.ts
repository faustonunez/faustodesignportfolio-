/** Explore-only grid item (Variant B). Not used by production homepage. */

export type ExploreGridSpan = "full" | "half" | "featured";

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
  /** Per-card image ratio override (half, full, or featured tall ratio for Variant D). */
  imageAspect?: ExploreGridSpan;
  /** Background color hex for the entire card when cardBg is enabled. */
  cardBgColor?: string;
};

export type ExploreGridRow =
  | { type: "full"; itemId: string }
  | { type: "pair"; itemIds: [string, string] }
  /** Variant C — Figma Sections (node 14551:17782), e.g. 3-column last row. */
  | { type: "row"; columns: 2 | 3; itemIds: string[]; spans?: number[] }
  /** Variant D — Figma Sections (node 14538:11015): featured left + stacked right. */
  | {
      type: "featured-split";
      featuredId: string;
      stackIds: [string, string];
      /** When true, stack is on the left and featured is on the right. */
      reversed?: boolean;
    }
  /** Variant E — one card displayed as hero: image left, own text right. */
  | { type: "hero-split"; itemId: string }
  /** Variant E — two cards side by side, right card is wider (~60%). */
  | { type: "asymmetric-pair"; leftId: string; rightId: string }
  /** Variant D4 — full-width featured hero card. */
  | { type: "featured-hero"; itemId: string }
  /** Variant D4 — two cards with 1.4fr / 1fr ratio on desktop. */
  | {
      type: "asymmetric-pair";
      itemIds: [string, string];
      ratio?: [number, number];
    };
