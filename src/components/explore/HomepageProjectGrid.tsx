import { Link } from "react-router-dom";

import { itemMatchesFilter } from "@/data/exploreFilters";
import type { ExploreFilterId, ExploreGridItem, ExploreGridRow } from "@/types/exploreGridItem";

import { HomepageProjectCard, cardGradient, NOISE_BG } from "./HomepageProjectCard";

type HomepageProjectGridProps = {
  rows: ExploreGridRow[];
  items: ExploreGridItem[];
  activeFilter: ExploreFilterId;
  compactSpacing?: boolean;
  scrollReveal?: boolean;
  /** D2 — cleaner card typography and text-only tags (Figma 14566:19875). */
  cardVariant?: "default" | "clean";
  /** D3 — dot separators between tags on clean cards. */
  tagDots?: boolean;
  /** D3 — wider featured row gap and featured card text spacing. */
  featuredRowSpacing?: boolean;
  archiveHref?: string;
  showArchiveCta?: boolean;
  cardBg?: boolean;
  colorImageBg?: boolean;
  imageBgColor?: string;
  /** Tailwind gap class for spacing between rows (default gap-12). */
  rowGapClass?: string;
  largeTitles?: boolean;
};

const scrollRevealAttr = (enabled: boolean) =>
  enabled ? ({ "data-scroll-reveal": true } as const) : {};

const MD_COL_SPAN: Record<number, string> = {
  1: "col-span-12 md:col-span-1",
  2: "col-span-12 md:col-span-2",
  3: "col-span-12 md:col-span-3",
  4: "col-span-12 md:col-span-4",
  5: "col-span-12 md:col-span-5",
  6: "col-span-12 md:col-span-6",
  7: "col-span-12 md:col-span-7",
  8: "col-span-12 md:col-span-8",
  9: "col-span-12 md:col-span-9",
  10: "col-span-12 md:col-span-10",
  11: "col-span-12 md:col-span-11",
  12: "col-span-12 md:col-span-12",
};

function filterItems(
  items: ExploreGridItem[],
  filterId: ExploreFilterId,
): ExploreGridItem[] {
  return items.filter((item) => itemMatchesFilter(item, filterId));
}

export function HomepageProjectGrid({
  rows,
  items,
  activeFilter,
  compactSpacing = false,
  scrollReveal = false,
  cardVariant = "default",
  tagDots = false,
  featuredRowSpacing = false,
  archiveHref = "/projects",
  showArchiveCta = true,
  cardBg = false,
  colorImageBg = false,
  imageBgColor,
  rowGapClass = "gap-12",
  largeTitles = false,
}: HomepageProjectGridProps) {
  const visibleIds = new Set(
    filterItems(items, activeFilter).map((item) => item.id),
  );
  const itemsById = new Map(items.map((item) => [item.id, item]));
  const hasVisible = filterItems(items, activeFilter).length > 0;

  return (
    <div
      id="work"
      className={
        compactSpacing
          ? "flex w-full flex-col items-center pb-16 pt-8 md:pt-10"
          : "flex w-full flex-col items-center pb-16 pt-6"
      }
      style={{ scrollMarginTop: "150px" }}
    >
      <div className={`flex w-full max-w-[1600px] flex-col ${rowGapClass}`}>
        {rows.map((row, rowIndex) => {
          if (row.type === "featured-split") {
            const featured = visibleIds.has(row.featuredId)
              ? itemsById.get(row.featuredId)
              : undefined;
            const stackItems = row.stackIds
              .map((id) => (visibleIds.has(id) ? itemsById.get(id) : undefined))
              .filter((item): item is ExploreGridItem => Boolean(item));

            if (!featured && stackItems.length === 0) return null;

            const featuredCol = featured ? (
              <div
                className="flex min-h-0 min-w-0 flex-1 flex-col"
                {...scrollRevealAttr(scrollReveal)}
              >
                <HomepageProjectCard
                  item={featured}
                  imageAspect="featured"
                  imageStretch
                  variant={cardVariant}
                  tagDots={tagDots}
                  featuredSpacing={featuredRowSpacing}
                  colorImageBg={colorImageBg}
                  imageBgColor={imageBgColor}
                  largeTitles={largeTitles}
                />
              </div>
            ) : null;

            const stackCol = stackItems.length > 0 ? (
              <div className="flex w-full flex-col gap-4 lg:w-[485px] lg:shrink-0">
                {stackItems.map((item) => (
                  <div key={item.id} {...scrollRevealAttr(scrollReveal)}>
                    <HomepageProjectCard
                      item={item}
                      variant={cardVariant}
                      tagDots={tagDots}
                      colorImageBg={colorImageBg}
                      imageBgColor={imageBgColor}
                      largeTitles={largeTitles}
                    />
                  </div>
                ))}
              </div>
            ) : null;

            return (
              <div
                key={`featured-split-${rowIndex}`}
                className={
                  featuredRowSpacing
                    ? "flex flex-col gap-4 lg:flex-row lg:items-stretch lg:gap-6"
                    : "flex flex-col gap-4 lg:flex-row lg:items-stretch lg:gap-4"
                }
              >
                {row.reversed ? stackCol : featuredCol}
                {row.reversed ? featuredCol : stackCol}
              </div>
            );
          }

          if (row.type === "row") {
            const rowItems = row.itemIds
              .map((id) =>
                visibleIds.has(id) ? itemsById.get(id) : undefined,
              )
              .filter((item): item is ExploreGridItem => Boolean(item));

            if (rowItems.length === 0) return null;

            const columns =
              row.columns === 3 && rowItems.length < 3 ? rowItems.length : row.columns;

            if (row.spans && row.spans.length === rowItems.length) {
              return (
                <div
                  key={`row-${row.itemIds.join("-")}-${rowIndex}`}
                  className="grid grid-cols-12 gap-4"
                >
                  {rowItems.map((item, i) => (
                    <div
                      key={item.id}
                      className={MD_COL_SPAN[row.spans![i]] ?? "col-span-12"}
                      {...scrollRevealAttr(scrollReveal)}
                    >
                      <HomepageProjectCard
                        item={item}
                        variant={cardVariant}
                        tagDots={tagDots}
                        cardBg={cardBg}
                        largeTitles={largeTitles}
                      />
                    </div>
                  ))}
                </div>
              );
            }

            const gridClass =
              columns === 3
                ? "grid grid-cols-1 gap-4 md:grid-cols-3"
                : columns === 2
                  ? "grid grid-cols-1 gap-4 md:grid-cols-2"
                  : "grid grid-cols-1 gap-4";

            return (
              <div
                key={`row-${row.itemIds.join("-")}-${rowIndex}`}
                className={gridClass}
              >
                {rowItems.map((item) => (
                  <div key={item.id} {...scrollRevealAttr(scrollReveal)}>
                    <HomepageProjectCard
                      item={item}
                      variant={cardVariant}
                      tagDots={tagDots}
                      cardBg={cardBg}
                      largeTitles={largeTitles}
                    />
                  </div>
                ))}
              </div>
            );
          }

          if (row.type === "hero-split") {
            const item = visibleIds.has(row.itemId) ? itemsById.get(row.itemId) : undefined;
            if (!item) return null;

            return (
              <a
                key={`hero-split-${rowIndex}`}
                href={item.link}
                className={[
                  "group flex flex-col overflow-hidden rounded-lg lg:flex-row lg:items-stretch",
                  cardBg ? "relative isolate" : "bg-brand-primary-20",
                ].join(" ")}
                style={cardBg ? { background: cardGradient(item.cardBgColor ?? "#FBF3EE") } : undefined}
                {...scrollRevealAttr(scrollReveal)}
              >
                {cardBg && (
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -z-[1] opacity-[0.18] mix-blend-soft-light"
                    style={{ backgroundImage: NOISE_BG, backgroundSize: "180px 180px" }}
                  />
                )}
                {/* Image side — padded, natural aspect ratio preserved */}
                <div className="flex-[3] p-6 lg:py-10 lg:pl-10 lg:pr-6">
                  <div className="overflow-hidden rounded-lg">
                    {item.video ? (
                      <video
                        src={item.video}
                        muted
                        playsInline
                        autoPlay
                        loop={false}
                        className="block w-full"
                      />
                    ) : item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="block w-full"
                      />
                    ) : null}
                  </div>
                </div>
                {/* Text side */}
                <div className="flex flex-[2] flex-col justify-center gap-6 px-10 py-12 lg:py-16">
                  <p className="font-lato text-sm uppercase tracking-[0.3em] text-brand-secondary-40">
                    {item.company}
                  </p>
                  <h4 className="text-brand-secondary-100-text transition-opacity group-hover:opacity-70">
                    {item.title}
                  </h4>
                  {item.badges.length > 0 && (
                    <div className="flex flex-wrap gap-x-3 gap-y-1">
                      {item.badges.map((badge, i) => (
                        <span key={badge} className="flex items-center gap-3 font-lato text-base text-brand-secondary-40">
                          {i > 0 && <span className="size-1 rounded-full bg-brand-secondary-40/40" />}
                          {badge}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </a>
            );
          }

          if (row.type === "asymmetric-pair") {
            const left = visibleIds.has(row.leftId) ? itemsById.get(row.leftId) : undefined;
            const right = visibleIds.has(row.rightId) ? itemsById.get(row.rightId) : undefined;
            if (!left && !right) return null;

            return (
              <div
                key={`asymmetric-pair-${rowIndex}`}
                className="flex flex-col gap-4 lg:flex-row lg:items-stretch lg:gap-4"
              >
                {left && (
                  <div className="flex-[5]" {...scrollRevealAttr(scrollReveal)}>
                    <HomepageProjectCard item={left} variant={cardVariant} tagDots={tagDots} cardBg={cardBg} largeTitles={largeTitles} />
                  </div>
                )}
                {right && (
                  <div className="flex-[7]" {...scrollRevealAttr(scrollReveal)}>
                    <HomepageProjectCard item={right} variant={cardVariant} tagDots={tagDots} cardBg={cardBg} largeTitles={largeTitles} />
                  </div>
                )}
              </div>
            );
          }

          return null;
        })}

        {!hasVisible && (
          <p className="py-16 text-center font-lato text-lg text-brand-secondary-40">
            No projects match this filter.
          </p>
        )}
      </div>

      {showArchiveCta && hasVisible && (
        <div
          className="mt-12 flex justify-center"
          {...scrollRevealAttr(scrollReveal)}
        >
          <Link
            to={archiveHref}
            className="rounded-full border-2 border-brand-secondary-100-text px-10 py-2 font-lato text-[18px] leading-[1.4] text-brand-secondary-100-text transition-opacity hover:opacity-80"
          >
            View Archive Projects
          </Link>
        </div>
      )}
    </div>
  );
}
