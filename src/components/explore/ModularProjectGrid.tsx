import type { ExploreFilterId, ExploreGridItem, ExploreGridRow } from "@/types/exploreGridItem";
import { itemMatchesFilter } from "@/data/exploreFilters";
import { ModularProjectCard } from "./ModularProjectCard";

type ModularProjectGridProps = {
  rows: ExploreGridRow[];
  items: ExploreGridItem[];
  activeFilter: ExploreFilterId;
  /** Figma Variant C (node 14551:17782) — row gaps and compact cards. */
  variant?: "default" | "c";
  scrollReveal?: boolean;
};

function filterItems(
  items: ExploreGridItem[],
  filterId: ExploreFilterId,
): ExploreGridItem[] {
  return items.filter((item) => itemMatchesFilter(item, filterId));
}

function rowGridClass(columns: 2 | 3): string {
  if (columns === 3) {
    return "grid grid-cols-1 gap-4 md:grid-cols-3";
  }
  return "grid grid-cols-1 gap-4 md:grid-cols-2";
}

export function ModularProjectGrid({
  rows,
  items,
  activeFilter,
  variant = "default",
  scrollReveal = false,
}: ModularProjectGridProps) {
  const visibleIds = new Set(
    filterItems(items, activeFilter).map((item) => item.id),
  );
  const itemsById = new Map(items.map((item) => [item.id, item]));
  const isVariantC = variant === "c";
  const density = isVariantC ? "compact" : "default";

  let cardIndex = 0;

  return (
    <div
      id="work"
      className={
        isVariantC
          ? "flex w-full justify-center pt-6"
          : "flex w-full justify-center px-5 pb-16 pt-6 md:px-0"
      }
      style={{ scrollMarginTop: "150px" }}
    >
      <div
        className={
          isVariantC
            ? "flex w-full max-w-[1600px] flex-col gap-12"
            : "flex w-full max-w-[1600px] flex-col gap-12"
        }
        style={scrollReveal ? { perspective: "1200px" } : undefined}
      >
        {rows.map((row, rowIndex) => {
          if (row.type === "full") {
            if (!visibleIds.has(row.itemId)) return null;
            const item = itemsById.get(row.itemId);
            if (!item) return null;
            return (
              <div key={`full-${row.itemId}-${rowIndex}`}>
                <ModularProjectCard
                  item={item}
                  span="full"
                  density={density}
                  scrollReveal={scrollReveal}
                  cardIndex={cardIndex++}
                  
                />
              </div>
            );
          }

          if (row.type === "featured-split") {
            return null;
          }

          if (row.type === "row") {
            const rowItems = row.itemIds
              .map((id) =>
                visibleIds.has(id) ? itemsById.get(id) : undefined,
              )
              .filter((item): item is ExploreGridItem => Boolean(item));

            if (rowItems.length === 0) return null;

            const span: "full" | "half" =
              row.columns === 3 ? "full" : "half";
            const columns =
              row.columns === 3 && rowItems.length < 3 ? 2 : row.columns;

            return (
              <div
                key={`row-${row.itemIds.join("-")}-${rowIndex}`}
                className={rowGridClass(columns)}
              >
                {rowItems.map((item) => (
                  <ModularProjectCard
                    key={item.id}
                    item={item}
                    span={span}
                    density={density}
                    scrollReveal={scrollReveal}
                    cardIndex={cardIndex++}
                    
                  />
                ))}
              </div>
            );
          }

          if (row.type !== "pair") return null;

          const pairItems = row.itemIds
            .map((id) => (visibleIds.has(id) ? itemsById.get(id) : undefined))
            .filter((item): item is ExploreGridItem => Boolean(item));

          if (pairItems.length === 0) return null;

          return (
            <div
              key={`pair-${row.itemIds.join("-")}-${rowIndex}`}
              className="grid grid-cols-1 gap-4 md:grid-cols-2"
            >
              {pairItems.map((item) => (
                <ModularProjectCard
                  key={item.id}
                  item={item}
                  span="half"
                  density={density}
                  scrollReveal={scrollReveal}
                  cardIndex={cardIndex++}
                  
                />
              ))}
            </div>
          );
        })}

        {filterItems(items, activeFilter).length === 0 && (
          <p className="py-16 text-center font-lato text-lg text-brand-secondary-40">
            No projects match this filter.
          </p>
        )}
      </div>
    </div>
  );
}
