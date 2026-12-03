import { Helmet } from "react-helmet-async";

import { ModularProjectCard } from "@/components/explore/ModularProjectCard";
import { EXPLORE_WORK_ITEMS } from "@/data/exploreWorkItems";

export function AllProjects() {
  return (
    <div id="body" className="w-full flex justify-center">
      <Helmet>
        <title>All Projects | Fausto Nuñez</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="flex w-full flex-col items-center bg-brand-primary-20">
        <div className="responsive-width w-full px-5 py-16 md:px-20">
          <h2 className="mb-12 mt-24 md:mt-28">All Projects</h2>

          <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
            {EXPLORE_WORK_ITEMS.map((item) => (
              <ModularProjectCard key={item.id} item={item} span="half" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
