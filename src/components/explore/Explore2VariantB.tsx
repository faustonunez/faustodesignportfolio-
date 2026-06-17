import { ProjectCardsSection } from "@/components/ProjectCardsSection";
import { getCardsForHomepage } from "@/data/projectCards";

/** Explore2 variant B — clone of A, ready for independent tweaking. */
export function Explore2VariantB() {
  return <ProjectCardsSection cards={getCardsForHomepage()} />;
}
