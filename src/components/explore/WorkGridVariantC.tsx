import { VARIANT_C_LAYOUT } from "@/data/exploreGridLayouts";
import { getCardsForHomepage } from "@/data/projectCards";
import { WorkGridFromLayout } from "./WorkGridFromLayout";

/** Placeholder — uniform 2-column grid for iteration. */
export function WorkGridVariantC() {
  return (
    <WorkGridFromLayout slots={VARIANT_C_LAYOUT} cards={getCardsForHomepage()} />
  );
}
