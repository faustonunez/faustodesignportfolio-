import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const REVEAL_SELECTOR = "[data-scroll-reveal]";

/**
 * Fade/slide-in children when they enter the viewport (D2 explore only).
 * Attach `data-scroll-reveal` to animatable elements inside the returned ref.
 */
export function useExploreScrollReveal(enabled: boolean, deps: unknown[] = []) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;

    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const ctx = gsap.context(() => {
      const targets = gsap.utils.toArray<HTMLElement>(
        root.querySelectorAll(REVEAL_SELECTOR),
      );

      if (targets.length === 0) return;

      if (prefersReducedMotion) {
        gsap.set(targets, { opacity: 1, y: 0, filter: "blur(0px)" });
        return;
      }

      gsap.set(targets, {
        opacity: 0,
        y: 28,
        filter: "blur(4px)",
      });

      targets.forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.65,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            scroller: document.body,
            start: "top 88%",
            toggleActions: "play none none none",
            once: true,
          },
        });
      });
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    refresh();
    const onLoad = () => refresh();
    window.addEventListener("load", onLoad);

    return () => {
      window.removeEventListener("load", onLoad);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- re-run when grid content changes
  }, [enabled, ...deps]);

  return rootRef;
}
