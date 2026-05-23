import type { ExploreGridSlot } from "@/data/exploreGridLayouts";
import type { ProjectCardConfig } from "@/data/projectCards";
import { WorkGridCard } from "./WorkGridCard";

type WorkGridFromLayoutProps = {
  slots: ExploreGridSlot[];
  cards: ProjectCardConfig[];
};

export function WorkGridFromLayout({ slots, cards }: WorkGridFromLayoutProps) {
  const cardsById = new Map(cards.map((card) => [card.id, card]));

  return (
    <div
      id="work"
      className="lg:mt-[200px] my-[80px] flex justify-center items-center"
      style={{ scrollMarginTop: "150px" }}
    >
      <div className="responsive-width grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-x-6 md:gap-y-12">
        {slots.map((slot) => {
          const card = cardsById.get(slot.cardId);
          if (!card) return null;

          const spanClass =
            slot.span === "full" ? "md:col-span-2" : "md:col-span-1";

          return (
            <div key={slot.cardId} className={spanClass}>
              <WorkGridCard card={card} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
