import TheMuseSearchHeroImg from "@/assets/images/search/themuse-search-hero.png";
import MayaVideo from "@/assets/images/homepage/cc-maya-prototype.mp4";
import CloudestateVideo from "@/assets/images/homepage/cc-ce-asset-manager-prototype-trim.mp4";
import VideoPlayerVideo from "@/assets/images/homepage/cc-video-player-mvp.mp4";
import { getCardsForHomepage } from "@/data/projectCards";
import type { ExploreFilterId, ExploreGridItem } from "@/types/exploreGridItem";

function tagsFromBadges(
  badges: string[],
  company: string,
): ExploreFilterId[] {
  const tags = new Set<ExploreFilterId>(["featured"]);
  const normalized = badges.map((b) => b.toLowerCase());
  const companyLower = company.toLowerCase();

  if (normalized.some((b) => b.includes("design system"))) {
    tags.add("design-systems");
  }
  if (
    normalized.some((b) =>
      ["b2c", "b2b", "marketplace"].some((k) => b.includes(k)),
    )
  ) {
    tags.add("marketplace");
  }
  if (normalized.some((b) => b.includes("saas") || b.includes("fintech"))) {
    tags.add("saas");
  }
  if (
    companyLower.includes("warner") ||
    normalized.some((b) => b.includes("media"))
  ) {
    tags.add("media-entertainment");
  }
  if (
    normalized.some((b) =>
      ["ai", "prototyping", "mobile", "0→1", "0->1"].some((k) =>
        b.includes(k),
      ),
    )
  ) {
    tags.add("zero-to-one");
  }
  if (normalized.some((b) => b === "ai" || b.includes("ai-powered"))) {
    tags.add("ai");
  }
  if (normalized.some((b) => b.includes("research"))) {
    tags.add("research");
  }

  return [...tags];
}

/** Figma copy overrides for Frame159 (node 14551:17518). */
const FIGMA_OVERRIDES: Record<
  string,
  Partial<Pick<ExploreGridItem, "company" | "title" | "badges" | "imageAspect" | "video" | "cardBgColor">>
> = {
  maya: {
    title: "Rethinking Content Discovery Through AI",
    badges: ["AI-Powered", "Branding", "0→1"],
    video: MayaVideo,
    cardBgColor: "#CFDCE5", // cool blue-grey — brand-secondary-10
  },
  jdp: {
    badges: ["User Research", "B2C", "Usability Testing"],
    cardBgColor: "#F7E2D2", // warm peach — brand-primary-30
  },
  rebrand: {
    title: "The Muse’s Rebranding and evolving Design System",
    badges: ["Design System", "Branding", "Marketplace"],
    imageAspect: "full",
    cardBgColor: "#EDEEF5", // cool lavender — brand-tertiary-20
  },
  search: {
    company: "The Muse",
    title: "The Muse Search Page Redesign",
    badges: ["Design System", "Usability Testing", "A/B Testing"],
  },
  cloudestate: {
    company: "Cloudestate",
    badges: ["SaaS", "Design System", "B2B", "0→1"],
    video: CloudestateVideo,
    cardBgColor: "#F7E2D2", // warm peach — brand-primary-30
  },
  buildbook: {
    company: "Buildbook",
    title: "New approach to construction management",
    badges: ["Mobile", "B2B2C", "Design System", "0→1"],
    cardBgColor: "#FBF3EE", // warm beige — brand-primary-20
  },
  videoplayer: {
    company: "Warner bros.",
    title: "Designing an adaptable video player",
    badges: ["Design System", "User Research", "Media & Entertainment"],
    video: VideoPlayerVideo,
    cardBgColor: "#CFDCE5", // cool blue-grey — brand-secondary-10
  },
  warner: {
    company: "Warner bros.",
    title: "Systematizing a web video streaming experience",
    badges: ["Design System", "Media & Entertainment"],
  },
};

function cardToExploreItem(
  card: ReturnType<typeof getCardsForHomepage>[number],
): ExploreGridItem {
  const overrides = FIGMA_OVERRIDES[card.id] ?? {};
  const badges = overrides.badges ?? card.badges ?? [];
  const company = overrides.company ?? card.subtitle;

  return {
    id: card.id,
    company,
    title: overrides.title ?? card.title,
    image: card.image,
    video: overrides.video,
    link: card.link ?? "#",
    badges,
    filterTags: tagsFromBadges(badges, company),
    imageClassName: card.imageClassName,
    imageAspect: overrides.imageAspect,
    cardBgColor: overrides.cardBgColor,
  };
}

const searchExploreItem: ExploreGridItem = {
  id: "search",
  company: "The Muse",
  title: "The Muse Search Page Redesign",
  image: TheMuseSearchHeroImg,
  link: "/themuse-search",
  badges: ["Design System", "Usability Testing", "A/B Testing"],
  filterTags: tagsFromBadges(
    ["Design System", "Usability Testing", "A/B Testing"],
    "The Muse",
  ),
};

export const EXPLORE_WORK_ITEMS: ExploreGridItem[] = [
  ...getCardsForHomepage().map(cardToExploreItem),
  searchExploreItem,
];
