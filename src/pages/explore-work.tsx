import { Helmet } from "react-helmet-async";
import { useSearchParams } from "react-router-dom";

import {
  LayoutToggle,
  parseLayoutParam,
  type ExploreLayoutId,
} from "@/components/explore/LayoutToggle";
import { WorkGridVariantA } from "@/components/explore/WorkGridVariantA";
import { WorkGridVariantB } from "@/components/explore/WorkGridVariantB";
import { WorkGridVariantC } from "@/components/explore/WorkGridVariantC";

function ActiveVariant({ layout }: { layout: ExploreLayoutId }) {
  switch (layout) {
    case "b":
      return <WorkGridVariantB />;
    case "c":
      return <WorkGridVariantC />;
    default:
      return <WorkGridVariantA />;
  }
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
            Grid exploration — not production. Homepage at{" "}
            <a href="/" className="underline">
              /
            </a>{" "}
            is unchanged.
          </p>
        </div>

        <div className="responsive-width sticky top-[72px] z-20 w-full bg-brand-greys-0/95 py-6 backdrop-blur-sm">
          <LayoutToggle active={layout} onChange={setLayout} />
        </div>

        <ActiveVariant layout={layout} />
      </div>
    </div>
  );
}
