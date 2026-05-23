import { useMemo, useState } from "react";

import { VARIANT_B_ROWS } from "@/data/exploreGridLayouts";
import { EXPLORE_SANDBOX_ITEMS, SANDBOX_GRID_ROWS } from "@/data/exploreSandboxItems";
import { EXPLORE_WORK_ITEMS } from "@/data/exploreWorkItems";
import type { ExploreFilterId } from "@/types/exploreGridItem";

import { ExploreFilterBar } from "./ExploreFilterBar";
import { ModularProjectGrid } from "./ModularProjectGrid";
import {
  WorkSandboxToggle,
  type ExploreContentMode,
} from "./WorkSandboxToggle";

/** Figma Frame159 — modular grid with Work/Sandbox toggle and filters. */
export function WorkGridVariantB() {
  const [contentMode, setContentMode] = useState<ExploreContentMode>("work");
  const [activeFilter, setActiveFilter] = useState<ExploreFilterId>("featured");

  const { rows, items } = useMemo(() => {
    if (contentMode === "sandbox") {
      return { rows: SANDBOX_GRID_ROWS, items: EXPLORE_SANDBOX_ITEMS };
    }
    return { rows: VARIANT_B_ROWS, items: EXPLORE_WORK_ITEMS };
  }, [contentMode]);

  const handleModeChange = (mode: ExploreContentMode) => {
    setContentMode(mode);
    setActiveFilter("featured");
  };

  return (
    <div className="flex w-full flex-col">
      <div className="responsive-width flex w-full flex-col gap-6 border-b border-brand-secondary-10 px-4 py-4 md:flex-row md:items-center md:justify-between md:px-0 md:py-4">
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
      />
    </div>
  );
}
