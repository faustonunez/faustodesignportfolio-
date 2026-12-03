import { Helmet } from "react-helmet-async";
import { useMemo, useState } from "react";

import { Hero } from "@/components/Hero";
import { HomepageProjectGrid } from "@/components/explore/HomepageProjectGrid";
import {
  WorkSandboxToggle,
  type ExploreContentMode,
} from "@/components/explore/WorkSandboxToggle";
import {
  VARIANT_ARCHIVE_SANDBOX_ROWS,
  VARIANT_ARCHIVE_WORK_ROWS,
} from "@/data/exploreGridLayouts";
import { EXPLORE_SANDBOX_ITEMS } from "@/data/exploreSandboxItems";
import { getArchiveWorkItems } from "@/data/exploreVariantD3";
import type { ExploreFilterId } from "@/types/exploreGridItem";

const META_DESCRIPTION =
  "Archive of product design case studies and sandbox experiments by Fausto Nuñez.";

/** All production work projects plus sandbox experiments in a 3-column grid. */
export function ArchiveProjects() {
  const [contentMode, setContentMode] = useState<ExploreContentMode>("work");
  const activeFilter: ExploreFilterId = "featured";

  const { rows, items } = useMemo(() => {
    if (contentMode === "sandbox") {
      return {
        rows: VARIANT_ARCHIVE_SANDBOX_ROWS,
        items: EXPLORE_SANDBOX_ITEMS,
      };
    }
    return {
      rows: VARIANT_ARCHIVE_WORK_ROWS,
      items: getArchiveWorkItems(),
    };
  }, [contentMode]);

  const handleModeChange = (mode: ExploreContentMode) => {
    setContentMode(mode);
  };

  return (
    <div id="body" className="flex w-full justify-center">
      <Helmet>
        <title>Archive Projects | Fausto Nuñez</title>
        <meta name="description" content={META_DESCRIPTION} />
      </Helmet>

      <div className="flex w-full flex-col items-center">
        <Hero fitViewport={false} />
        <section className="w-full bg-brand-primary-20">
          <div className="flex w-full justify-center px-5 md:px-20">
            <div className="responsive-width ml-0 flex w-full max-w-[1600px] flex-col">
              <div className="flex w-full items-center justify-center border-b border-brand-secondary-10 py-6 pt-8 md:py-8 md:pt-12">
                <WorkSandboxToggle mode={contentMode} onChange={handleModeChange} />
              </div>

              <HomepageProjectGrid
                rows={rows}
                items={items}
                activeFilter={activeFilter}
                compactSpacing
                cardVariant="clean"
                tagDots
                showArchiveCta={false}
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
