import type { ExploreFilterId, ExploreGridItem, ExploreGridRow } from "@/types/exploreGridItem";
import { itemMatchesFilter } from "@/data/exploreFilters";
import { ModularProjectCard } from "./ModularProjectCard";

type ModularProjectGridProps = {
  rows: ExploreGridRow[];
  items: ExploreGridItem[];
  activeFilter: ExploreFilterId;
};

function filterItems(
  items: ExploreGridItem[],
  filterId: ExploreFilterId,
): ExploreGridItem[] {
  return items.filter((item) => itemMatchesFilter(item, filterId));
}

export function ModularProjectGrid({
  rows,
  items,
  activeFilter,
}: ModularProjectGridProps) {
  const visibleIds = new Set(
    filterItems(items, activeFilter).map((item) => item.id),
  );
  const itemsById = new Map(items.map((item) => [item.id, item]));

  return (
    <div
      id="work"
      className="flex w-full justify-center lg:my-[80px] my-[48px]"
      style={{ scrollMarginTop: "150px" }}
    >
      <div className="responsive-width flex w-full flex-col gap-10 md:gap-12">
        {rows.map((row, rowIndex) => {
          if (row.type === "full") {
            if (!visibleIds.has(row.itemId)) return null;
            const item = itemsById.get(row.itemId);
            if (!item) return null;
            return (
              <div key={`full-${row.itemId}-${rowIndex}`}>
                <ModularProjectCard item={item} span="full" />
              </div>
            );
          }

          const pairItems = row.itemIds
            .map((id) => (visibleIds.has(id) ? itemsById.get(id) : undefined))
            .filter((item): item is ExploreGridItem => Boolean(item));

          if (pairItems.length === 0) return null;

          return (
            <div
              key={`pair-${row.itemIds.join("-")}-${rowIndex}`}
              className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-4"
            >
              {pairItems.map((item) => (
                <ModularProjectCard key={item.id} item={item} span="half" />
              ))}
            </div>
          );
        })}

        {filterItems(items, activeFilter).length === 0 && (
          <p className="text-center font-lato text-brand-secondary-40 text-lg py-16">
            No projects match this filter.
          </p>
        )}
      </div>
    </div>
  );
}
