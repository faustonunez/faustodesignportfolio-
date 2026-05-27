import { VARIANT_D4_ROWS } from "@/data/exploreGridLayouts";
import { getExploreItemsForVariantD3 } from "@/data/exploreVariantD3";

import { HomepageProjectGridD4 } from "./HomepageProjectGridD4";
import { useExploreScrollReveal } from "./useExploreScrollReveal";

type WorkGridVariantD4Props = {
  scrollReveal?: boolean;
};

/** D4 — three-row asymmetric homepage grid (explore only). */
export function WorkGridVariantD4({ scrollReveal = false }: WorkGridVariantD4Props) {
  const items = getExploreItemsForVariantD3();
  const scrollRootRef = useExploreScrollReveal(scrollReveal, [items]);

  return (
    <section className="w-full bg-brand-primary-20">
      <div className="flex w-full justify-center px-5 md:px-20">
        <div
          ref={scrollReveal ? scrollRootRef : undefined}
          className="responsive-width ml-0 flex w-full max-w-[1600px] flex-col"
        >
          <HomepageProjectGridD4
            rows={VARIANT_D4_ROWS}
            items={items}
            compactSpacing
            scrollReveal={scrollReveal}
            archiveHref="/archive"
          />
        </div>
      </div>
    </section>
  );
}
