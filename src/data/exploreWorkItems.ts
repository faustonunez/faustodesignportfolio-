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
      ["ai", "prototyping", "mobile"].some((k) => b.includes(k)),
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

function cardToExploreItem(
  card: ReturnType<typeof getCardsForHomepage>[number],
): ExploreGridItem {
  return {
    id: card.id,
    company: card.subtitle,
    title: card.title,
    image: card.image,
    link: card.link ?? "#",
    badges: card.badges ?? [],
    filterTags: tagsFromBadges(card.badges ?? [], card.subtitle),
    imageClassName: card.imageClassName,
  };
}

export const EXPLORE_WORK_ITEMS: ExploreGridItem[] =
  getCardsForHomepage().map(cardToExploreItem);
