import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";

import { EXPLORE_WORK_ITEMS } from "@/data/exploreWorkItems";
import type { ExploreGridRow } from "@/types/exploreGridItem";

import { WorkGridVariantD } from "./WorkGridVariantD";

const EXPLORE2_E_ROWS: ExploreGridRow[] = [
  { type: "hero-split", itemId: "maya" },
  { type: "row", columns: 3, itemIds: ["jdp", "rebrand", "buildbook"], spans: [4, 3, 5] },
  { type: "asymmetric-pair", leftId: "videoplayer", rightId: "cloudestate" },
];

/** Explore2 variant E — Figma layout ref: featured+text panel, 3-col, 2-col. */
export function Explore2VariantE() {
  const items = EXPLORE_WORK_ITEMS.filter((item) => item.id !== "search");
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

    gsap.to(el, { opacity: 1, y: -8, filter: "blur(0px)", duration: 0.5, ease: "power2.out", delay: 1.7 })
      .then(() => gsap.to(el, { y: 0, duration: 0.3, ease: "cubic-bezier(0.22, 1, 0.36, 1)" }));
  }, []);

  return (
    <div className="w-full">
      <div className="flex w-full justify-center px-5 md:px-20">
        <div className="responsive-width ml-0 flex w-full max-w-[1600px] flex-col">
          <h2 ref={headingRef} className="mb-8 mt-12 font-black">Work</h2>
        </div>
      </div>
      <WorkGridVariantD
        showFilters={false}
        showSandboxToggle={false}
        compactSpacing
        scrollReveal
        rows={EXPLORE2_E_ROWS}
        items={items}
        showArchiveCta={false}
        transparentBg
        cardBg
        rowGapClass="gap-4"
      />
    </div>
  );
}
