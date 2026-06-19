import { useLayoutEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useSearchParams } from "react-router-dom";

import { Hero } from "@/components/Hero";
import { WorkGridVariantA } from "@/components/explore/WorkGridVariantA";
import { Explore2VariantB } from "@/components/explore/Explore2VariantB";
import { Explore2VariantD } from "@/components/explore/Explore2VariantD";
import { Explore2VariantE } from "@/components/explore/Explore2VariantE";

type Explore2LayoutId = "a" | "b" | "c" | "d";

function parseLayout(value: string | null): Explore2LayoutId {
  if (value === "b") return "b";
  if (value === "c") return "c";
  if (value === "d") return "d";
  return "a";
}

function ActiveVariant({ layout }: { layout: Explore2LayoutId }) {
  if (layout === "b") return <Explore2VariantB />;
  if (layout === "c") return <Explore2VariantD />;  // old D → new C
  if (layout === "d") return <Explore2VariantE />;  // old E → new D
  return <WorkGridVariantA />;
}

function Explore2Toggle({
  active,
  onChange,
}: {
  active: Explore2LayoutId;
  onChange: (layout: Explore2LayoutId) => void;
}) {
  return (
    <div className="fixed bottom-6 right-6 z-50 md:bottom-8 md:right-8">
      <div
        className="inline-flex rounded-full border border-brand-secondary-10 bg-white/95 p-1 shadow-lg backdrop-blur-sm"
        role="tablist"
        aria-label="Work grid layout variant"
      >
        {(["a", "b", "c", "d"] as Explore2LayoutId[]).map((id) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={active === id}
            onClick={() => onChange(id)}
            className={[
              "rounded-full px-3 py-2 text-xs font-semibold uppercase transition-colors sm:px-4 md:px-4",
              active === id
                ? "bg-brand-secondary-60 text-white shadow-sm"
                : "text-brand-secondary-40 hover:text-brand-secondary-60",
            ].join(" ")}
          >
            {id}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Explore2() {
  const [searchParams, setSearchParams] = useSearchParams();
  const layout = parseLayout(searchParams.get("layout"));

  const setLayout = (next: Explore2LayoutId) => {
    setSearchParams({ layout: next }, { replace: true });
  };

  // Reset scroll to top whenever the layout variant changes. Runs after the
  // new layout commits to the DOM. Targets every possible scroll container,
  // because `overflow-x: hidden` on html/body can make either of them — not
  // window — the actual scroller.
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [layout]);

  return (
    <div id="body" className="w-full flex justify-center">
      <Helmet>
        <title>Explore 2 | Fausto Nuñez</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div
        className="flex w-full flex-col items-center"
        style={
          layout !== "a"
            ? { background: "linear-gradient(to bottom, #FBF3EE 0px, #FBF3EE 900px, #ffffff 1400px)" }
            : undefined
        }
      >
        <div className="responsive-width w-full border-b border-brand-secondary-10 bg-[#FFF8E7] px-4 py-3 text-center">
          <p className="text-brand-secondary-60 text-sm font-medium">
            Explore 2 — A is current design, B is your sandbox.
          </p>
        </div>

        <Hero key={layout} fitViewport={layout === "a"} />
        <ActiveVariant layout={layout} />
        <Explore2Toggle active={layout} onChange={setLayout} />
      </div>
    </div>
  );
}
