import {
  EXPLORE_FILTER_OPTIONS,
  itemMatchesFilter,
} from "@/data/exploreFilters";
import type { ExploreFilterId, ExploreGridItem } from "@/types/exploreGridItem";

type ExploreFilterBarProps = {
  items: ExploreGridItem[];
  activeFilter: ExploreFilterId;
  onChange: (filter: ExploreFilterId) => void;
};

export function ExploreFilterBar({
  items,
  activeFilter,
  onChange,
}: ExploreFilterBarProps) {
  const visibleFilters = EXPLORE_FILTER_OPTIONS.filter((option) => {
    if (option.id === "featured") return true;
    return items.some((item) => itemMatchesFilter(item, option.id));
  });

  return (
    <nav
      className="flex flex-wrap items-center justify-end gap-4 md:gap-6 lg:gap-6"
      aria-label="Project filters"
    >
      {visibleFilters.map((option) => {
        const isActive = activeFilter === option.id;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            className={[
              "font-lato whitespace-nowrap text-base leading-[1.2] transition-colors",
              isActive
                ? "font-semibold text-brand-secondary-100-text underline decoration-2 underline-offset-4"
                : "text-brand-secondary-60 hover:text-brand-secondary-100-text",
            ].join(" ")}
          >
            {option.label}
          </button>
        );
      })}
    </nav>
  );
}
