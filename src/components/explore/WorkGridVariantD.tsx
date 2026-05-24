import { useMemo, useState } from "react";

import {
  VARIANT_D_ROWS,
  VARIANT_D_SANDBOX_ROWS,
} from "@/data/exploreGridLayouts";
import { EXPLORE_SANDBOX_ITEMS } from "@/data/exploreSandboxItems";
import { getExploreItemsForVariantD } from "@/data/exploreVariantD";
import type { ExploreFilterId } from "@/types/exploreGridItem";

import { ExploreFilterBar } from "./ExploreFilterBar";
import { HomepageProjectGrid } from "./HomepageProjectGrid";
import { useExploreScrollReveal } from "./useExploreScrollReveal";
import {
  WorkSandboxToggle,
  type ExploreContentMode,
} from "./WorkSandboxToggle";

type WorkGridVariantDProps = {
  /** D2 — hide filter chips beside Work/Sandbox toggle. */
  showFilters?: boolean;
  /** D2 — center Work/Sandbox toggle in the toolbar row. */
  centerSandboxToggle?: boolean;
  /** D2 — extra spacing between compact hero and work grid. */
  compactSpacing?: boolean;
  /** D2 — GSAP scroll-triggered fade-in for grid content. */
  scrollReveal?: boolean;
};

/** Figma Sections (node 14538:11015) — featured + stack row, 3-col row, archive CTA. */
export function WorkGridVariantD({
  showFilters = true,
  centerSandboxToggle = false,
  compactSpacing = false,
  scrollReveal = false,
}: WorkGridVariantDProps) {
  const [contentMode, setContentMode] = useState<ExploreContentMode>("work");
  const [activeFilter, setActiveFilter] = useState<ExploreFilterId>("featured");

  const { rows, items } = useMemo(() => {
    if (contentMode === "sandbox") {
      return { rows: VARIANT_D_SANDBOX_ROWS, items: EXPLORE_SANDBOX_ITEMS };
    }
    return { rows: VARIANT_D_ROWS, items: getExploreItemsForVariantD() };
  }, [contentMode]);

  const handleModeChange = (mode: ExploreContentMode) => {
    setContentMode(mode);
    setActiveFilter("featured");
  };

  const scrollRootRef = useExploreScrollReveal(scrollReveal, [
    contentMode,
    activeFilter,
    rows,
  ]);

  return (
    <section className="w-full bg-brand-primary-20">
      <div className="flex w-full justify-center px-5 md:px-20">
        <div
          ref={scrollReveal ? scrollRootRef : undefined}
          className="responsive-width ml-0 flex w-full max-w-[1600px] flex-col"
        >
          <div
            className={[
              "flex w-full flex-col gap-6 border-b border-brand-secondary-10",
              compactSpacing
                ? "py-6 pt-8 md:py-8 md:pt-12"
                : "py-4",
              centerSandboxToggle
                ? "items-center justify-center"
                : "md:flex-row md:items-center md:justify-between",
            ].join(" ")}
            {...(scrollReveal ? { "data-scroll-reveal": true } : {})}
          >
            <WorkSandboxToggle mode={contentMode} onChange={handleModeChange} />
            {showFilters ? (
              <ExploreFilterBar
                items={items}
                activeFilter={activeFilter}
                onChange={setActiveFilter}
              />
            ) : null}
          </div>

          <HomepageProjectGrid
            rows={rows}
            items={items}
            activeFilter={activeFilter}
            compactSpacing={compactSpacing}
            scrollReveal={scrollReveal}
          />
        </div>
      </div>
    </section>
  );
}
