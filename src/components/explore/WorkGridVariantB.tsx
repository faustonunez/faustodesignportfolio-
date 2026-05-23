import { VARIANT_B_LAYOUT } from "@/data/exploreGridLayouts";
import { getCardsForHomepage } from "@/data/projectCards";
import { WorkGridFromLayout } from "./WorkGridFromLayout";

/** Figma reference — modular full / half-width grid. */
export function WorkGridVariantB() {
  return (
    <WorkGridFromLayout slots={VARIANT_B_LAYOUT} cards={getCardsForHomepage()} />
  );
}
