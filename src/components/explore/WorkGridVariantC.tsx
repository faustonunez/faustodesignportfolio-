import { useMemo, useState } from "react";

import { VARIANT_C_ROWS } from "@/data/exploreGridLayouts";
import { EXPLORE_SANDBOX_ITEMS, SANDBOX_GRID_ROWS } from "@/data/exploreSandboxItems";
import { getExploreItemsForVariantC } from "@/data/exploreVariantC";
import type { ExploreFilterId } from "@/types/exploreGridItem";

import { ExploreFilterBar } from "./ExploreFilterBar";
import { ModularProjectGrid } from "./ModularProjectGrid";
import {
  WorkSandboxToggle,
  type ExploreContentMode,
} from "./WorkSandboxToggle";

/** Figma Sections (node 14551:17782) — 2-col rows + 3-col footer row, compact cards. */
export function WorkGridVariantC() {
  const [contentMode, setContentMode] = useState<ExploreContentMode>("work");
  const [activeFilter, setActiveFilter] = useState<ExploreFilterId>("featured");

  const { rows, items } = useMemo(() => {
    if (contentMode === "sandbox") {
      return { rows: SANDBOX_GRID_ROWS, items: EXPLORE_SANDBOX_ITEMS };
    }
    return { rows: VARIANT_C_ROWS, items: getExploreItemsForVariantC() };
  }, [contentMode]);

  const handleModeChange = (mode: ExploreContentMode) => {
    setContentMode(mode);
    setActiveFilter("featured");
  };

  return (
    <section className="w-full bg-brand-primary-20">
      <div className="flex w-full justify-center px-5 md:px-20">
        <div className="responsive-width ml-0 flex w-full max-w-[1600px] flex-col">
          <div className="flex w-full flex-col gap-6 border-b border-brand-secondary-10 py-4 md:flex-row md:items-center md:justify-between">
            <WorkSandboxToggle mode={contentMode} onChange={handleModeChange} />
            <ExploreFilterBar
              items={items}
              activeFilter={activeFilter}
              onChange={setActiveFilter}
            />
          </div>

          <ModularProjectGrid
            rows={rows}
            items={items}
            activeFilter={activeFilter}
            variant="c"
          />
        </div>
      </div>
    </section>
  );
}
