import { Helmet } from "react-helmet-async";

import { Hero } from "../components/Hero";
import { WorkGridVariantD } from "@/components/explore/WorkGridVariantD";
import { VARIANT_D3_ROWS } from "@/data/exploreGridLayouts";
import { getExploreItemsForVariantD3 } from "@/data/exploreVariantD3";

const META_DESCRIPTION =
  "I’m a Senior Product Designer working with small and large, multi-disciplinary teams, leading large, end-to-end product initiatives with a holistic approach. I’m currently running my own UX/UI design studio, working with a variety of startups, enterprises, and agencies.";

export function Homepage() {
  return (
    <div id="body" className="w-full flex justify-center">
      <Helmet>
        <title>Fausto Nuñez</title>
        <meta name="description" content={META_DESCRIPTION} />
      </Helmet>
      <div className="flex-col justify-center">
        <Hero fitViewport={false} />
        <WorkGridVariantD
          showFilters={false}
          showSandboxToggle={false}
          compactSpacing
          rows={VARIANT_D3_ROWS}
          items={getExploreItemsForVariantD3()}
          archiveHref="/archive"
          tagDots
          featuredRowSpacing
          cardVariant="clean"
        />
      </div>
    </div>
  );
}
