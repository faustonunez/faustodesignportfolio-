import { Link } from "react-router-dom";

import type { ExploreGridItem, ExploreGridRow } from "@/types/exploreGridItem";

import { HomepageProjectCard } from "./HomepageProjectCard";

type HomepageProjectGridD4Props = {
  rows: ExploreGridRow[];
  items: ExploreGridItem[];
  compactSpacing?: boolean;
  scrollReveal?: boolean;
  archiveHref?: string;
  showArchiveCta?: boolean;
};

const scrollRevealAttr = (enabled: boolean) =>
  enabled ? ({ "data-scroll-reveal": true } as const) : {};

export function HomepageProjectGridD4({
  rows,
  items,
  compactSpacing = false,
  scrollReveal = false,
  archiveHref = "/archive",
  showArchiveCta = true,
}: HomepageProjectGridD4Props) {
  const itemsById = new Map(items.map((item) => [item.id, item]));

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
      <div className="flex w-full max-w-[1600px] flex-col gap-6 md:gap-8 lg:gap-12">
        {rows.map((row, rowIndex) => {
          if (row.type === "featured-hero") {
            const item = itemsById.get(row.itemId);
            if (!item) return null;

            return (
              <div key={`featured-hero-${rowIndex}`} {...scrollRevealAttr(scrollReveal)}>
                <HomepageProjectCard
                  item={item}
                  variant="clean"
                  pillTags
                  layout="featuredHorizontal"
                />
              </div>
            );
          }

          if (row.type === "row") {
            const rowItems = row.itemIds
              .map((id) => itemsById.get(id))
              .filter((item): item is ExploreGridItem => Boolean(item));

            if (rowItems.length === 0) return null;

            return (
              <div
                key={`row-${row.itemIds.join("-")}-${rowIndex}`}
                className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-6 lg:grid-cols-3 lg:gap-6"
              >
                {rowItems.map((item) => (
                  <div
                    key={item.id}
                    className="min-h-0"
                    {...scrollRevealAttr(scrollReveal)}
                  >
                    <HomepageProjectCard
                      item={item}
                      variant="clean"
                      pillTags
                      layout="stacked"
                    />
                  </div>
                ))}
              </div>
            );
          }

          if (row.type === "asymmetric-pair") {
            const pairItems = row.itemIds
              .map((id) => itemsById.get(id))
              .filter((item): item is ExploreGridItem => Boolean(item));

            if (pairItems.length === 0) return null;

            return (
              <div
                key={`asymmetric-${row.itemIds.join("-")}-${rowIndex}`}
                className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-6 lg:grid-cols-[1.4fr_1fr] lg:gap-6"
              >
                {pairItems.map((item) => (
                  <div
                    key={item.id}
                    className="min-h-0"
                    {...scrollRevealAttr(scrollReveal)}
                  >
                    <HomepageProjectCard
                      item={item}
                      variant="clean"
                      pillTags
                      layout="horizontal"
                    />
                  </div>
                ))}
              </div>
            );
          }

          return null;
        })}
      </div>

      {showArchiveCta && items.length > 0 && (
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
