import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";

import { EXPLORE_WORK_ITEMS } from "@/data/exploreWorkItems";
import type { ExploreGridRow } from "@/types/exploreGridItem";

import { WorkGridVariantD } from "./WorkGridVariantD";

// Top row: maya featured left, jdp + rebrand stacked right (same as C)
// Bottom row: buildbook + videoplayer stacked left, cloudestate featured right (reversed)
const EXPLORE2_D_ROWS: ExploreGridRow[] = [
  { type: "featured-split", featuredId: "maya", stackIds: ["jdp", "rebrand"] },
  { type: "featured-split", featuredId: "cloudestate", stackIds: ["buildbook", "videoplayer"], reversed: true },
];

const HIDDEN_IDS = ["search", "warner"];

/** Explore2 variant D — mirrored two-row featured-split layout. */
export function Explore2VariantD() {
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

    gsap.to(el, { opacity: 1, y: -8, filter: "blur(0px)", duration: 0.5, ease: "power2.out", delay: 1.7 })
      .then(() => gsap.to(el, { y: 0, duration: 0.3, ease: "cubic-bezier(0.22, 1, 0.36, 1)" }));
  }, []);

  return (
    <div className="w-full">
      <div className="flex w-full justify-center px-5 md:px-20">
        <div className="responsive-width ml-0 flex w-full max-w-[1600px] flex-col">
          <h3 ref={headingRef} className="mb-8 mt-12 text-center">Featured Work</h3>
        </div>
      </div>
      <WorkGridVariantD
        showFilters={false}
        showSandboxToggle={false}
        compactSpacing
        scrollReveal
        rows={EXPLORE2_D_ROWS}
        items={items}
        showArchiveCta={false}
        transparentBg
        colorImageBg
        imageBgColor="#CFDCE5"
        largeTitles
      />
    </div>
  );
}
