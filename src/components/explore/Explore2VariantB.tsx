import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";

import type { ExploreGridRow } from "@/data/exploreGridLayouts";
import { EXPLORE_WORK_ITEMS } from "@/data/exploreWorkItems";

import { ModularProjectGrid } from "./ModularProjectGrid";

const EXPLORE2_B_ROWS: ExploreGridRow[] = [
  { type: "full", itemId: "maya" },
  { type: "pair", itemIds: ["jdp", "rebrand"] },
  { type: "full", itemId: "cloudestate" },
  { type: "pair", itemIds: ["buildbook", "videoplayer"] },
];

const HIDDEN_IDS = ["search", "warner"];

/** Explore2 variant B — custom layout, no filters or toggle, ready for independent tweaking. */
export function Explore2VariantB() {
  const items = EXPLORE_WORK_ITEMS.filter((item) => !HIDDEN_IDS.includes(item.id));
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!headingRef.current) return;
    const el = headingRef.current;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    gsap.set(el, { opacity: 0, y: 24, filter: "blur(4px)" });

    if (prefersReducedMotion) {
      gsap.to(el, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.3, delay: 0.5 });
      return;
    }

    // Animate in after the Hero timeline finishes (~1.7s), settle like hero text blocks
    gsap.to(el, { opacity: 1, y: -8, filter: "blur(0px)", duration: 0.5, ease: "power2.out", delay: 1.7 })
      .then(() => gsap.to(el, { y: 0, duration: 0.3, ease: "cubic-bezier(0.22, 1, 0.36, 1)" }));
  }, []);

  return (
    <section className="w-full">
      <div className="flex w-full justify-center px-5 md:px-20">
        <div className="responsive-width ml-0 flex w-full max-w-[1600px] flex-col">
          <h3 ref={headingRef} className="mb-8 mt-12 text-center">Featured Work</h3>
          <ModularProjectGrid
            rows={EXPLORE2_B_ROWS}
            items={items}
            activeFilter="featured"
            scrollReveal
          />
        </div>
      </div>
    </section>
  );
}
