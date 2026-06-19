import { ProjectCardsSection } from "@/components/ProjectCardsSection";
import { getCardsForHomepage } from "@/data/projectCards";

/** Production baseline — imports existing section unchanged. */
export function WorkGridVariantA() {
  return <ProjectCardsSection cards={getCardsForHomepage()} />;
}
