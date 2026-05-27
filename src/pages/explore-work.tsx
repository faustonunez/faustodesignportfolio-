import { Helmet } from "react-helmet-async";
import { useSearchParams } from "react-router-dom";

import { Hero } from "@/components/Hero";
import {
  LayoutToggle,
  parseLayoutParam,
  type ExploreLayoutId,
} from "@/components/explore/LayoutToggle";
import { WorkGridVariantA } from "@/components/explore/WorkGridVariantA";
import { WorkGridVariantB } from "@/components/explore/WorkGridVariantB";
import { WorkGridVariantC } from "@/components/explore/WorkGridVariantC";
import { WorkGridVariantD } from "@/components/explore/WorkGridVariantD";
import { WorkGridVariantD4 } from "@/components/explore/WorkGridVariantD4";
import { VARIANT_D3_ROWS } from "@/data/exploreGridLayouts";
import { getExploreItemsForVariantD3 } from "@/data/exploreVariantD3";

function ActiveVariant({ layout }: { layout: ExploreLayoutId }) {
  switch (layout) {
    case "b":
      return <WorkGridVariantB />;
    case "c":
      return <WorkGridVariantC />;
    case "d1":
      return <WorkGridVariantD />;
    case "d2":
      return (
        <WorkGridVariantD
          showFilters={false}
          showSandboxToggle={false}
          compactSpacing
          scrollReveal
        />
      );
    case "d3":
      return (
        <WorkGridVariantD
          showFilters={false}
          showSandboxToggle={false}
          compactSpacing
          scrollReveal
          rows={VARIANT_D3_ROWS}
          items={getExploreItemsForVariantD3()}
          archiveHref="/archive"
          tagDots
          featuredRowSpacing
          cardVariant="clean"
        />
      );
    case "d4":
      return <WorkGridVariantD4 scrollReveal />;
    default:
      return <WorkGridVariantA />;
  }
}

function usesCompactHero(layout: ExploreLayoutId): boolean {
  return layout === "d2" || layout === "d3" || layout === "d4";
}

export function ExploreWork() {
  const [searchParams, setSearchParams] = useSearchParams();
  const layout = parseLayoutParam(searchParams.get("layout"));

  const setLayout = (next: ExploreLayoutId) => {
    setSearchParams({ layout: next }, { replace: true });
  };

  return (
    <div id="body" className="w-full flex justify-center">
      <Helmet>
        <title>Explore Work Grid | Fausto Nuñez</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="flex w-full flex-col items-center">
        <div className="responsive-width w-full border-b border-brand-secondary-10 bg-[#FFF8E7] px-4 py-3 text-center">
          <p className="text-brand-secondary-60 text-sm font-medium">
            Grid exploration — production homepage uses D3 at{" "}
            <a href="/" className="underline">
              /
            </a>
            .
          </p>
        </div>

        <Hero fitViewport={!usesCompactHero(layout)} />
        <ActiveVariant layout={layout} />
        <LayoutToggle active={layout} onChange={setLayout} />
      </div>
    </div>
  );
}
