import { PROJECT_CARDS } from "@/data/projectCards";
import type { ExploreFilterId, ExploreGridItem } from "@/types/exploreGridItem";

/** Homepage D3 — six case studies (excludes videoplayer). */
export const HOMEPAGE_D3_CARD_IDS = [
  "maya",
  "jdp",
  "rebrand",
  "cloudestate",
  "buildbook",
  "warner",
] as const;

/** Archive page — all seven production work projects. */
export const ARCHIVE_WORK_CARD_IDS = [
  "maya",
  "jdp",
  "rebrand",
  "cloudestate",
  "buildbook",
  "videoplayer",
  "warner",
] as const;

const cardsById = new Map(PROJECT_CARDS.map((card) => [card.id, card]));

function tagsFromBadges(): ExploreFilterId[] {
  return ["featured"];
}

/** Variant A copy and images only — no Figma explore overrides. */
function cardToExploreItem(id: string): ExploreGridItem {
  const card = cardsById.get(id)!;
  const badges = card.badges ?? [];

  return {
    id: card.id,
    company: card.subtitle,
    title: card.title,
    image: card.image,
    link: card.link ?? "#",
    badges,
    filterTags: tagsFromBadges(),
    imageClassName: card.imageClassName,
  };
}

export function getExploreItemsFromProjectCards(
  ids: readonly string[],
): ExploreGridItem[] {
  return ids.map((id) => cardToExploreItem(id));
}

/** D3 homepage grid — Maya featured, production copy/images. */
export function getExploreItemsForVariantD3(): ExploreGridItem[] {
  return getExploreItemsFromProjectCards(HOMEPAGE_D3_CARD_IDS).map((item) =>
    item.id === "maya"
      ? { ...item, imageAspect: "featured" as const }
      : item,
  );
}

export function getArchiveWorkItems(): ExploreGridItem[] {
  return getExploreItemsFromProjectCards(ARCHIVE_WORK_CARD_IDS);
}
