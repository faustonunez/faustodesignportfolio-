export type ExploreLayoutId = "a" | "b" | "c" | "d1" | "d2" | "d3" | "d4";

const LAYOUT_OPTIONS: {
  id: ExploreLayoutId;
  label: string;
  hint: string;
}[] = [
  { id: "a", label: "A", hint: "Production horizontal cards" },
  { id: "b", label: "B", hint: "Figma modular grid" },
  { id: "c", label: "C", hint: "3-column compact grid" },
  { id: "d1", label: "D1", hint: "Featured grid + full-viewport hero" },
  { id: "d2", label: "D2", hint: "Featured grid + compact hero, no filters" },
  {
    id: "d3",
    label: "D3",
    hint: "Maya featured, 6 projects, dot tags, archive page",
  },
  {
    id: "d4",
    label: "D4",
    hint: "Three-row asymmetric grid, featured hero + 3-up + 1.4fr pair",
  },
];

type LayoutToggleProps = {
  active: ExploreLayoutId;
  onChange: (layout: ExploreLayoutId) => void;
};

export function LayoutToggle({ active, onChange }: LayoutToggleProps) {
  return (
    <div
      className="fixed bottom-6 right-6 z-50 md:bottom-8 md:right-8"
      role="presentation"
    >
      <div
        className="inline-flex rounded-full border border-brand-secondary-10 bg-white/95 p-1 shadow-lg backdrop-blur-sm"
        role="tablist"
        aria-label="Work grid layout variant"
      >
        {LAYOUT_OPTIONS.map((option) => {
          const isActive = active === option.id;
          return (
            <button
              key={option.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              title={option.hint}
              onClick={() => onChange(option.id)}
              className={[
                "rounded-full px-3 py-2 text-xs font-semibold transition-colors sm:px-4 md:px-4",
                isActive
                  ? "bg-brand-secondary-60 text-white shadow-sm"
                  : "text-brand-secondary-40 hover:text-brand-secondary-60",
              ].join(" ")}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function parseLayoutParam(value: string | null): ExploreLayoutId {
  if (
    value === "b" ||
    value === "c" ||
    value === "d1" ||
    value === "d2" ||
    value === "d3" ||
    value === "d4"
  ) {
    return value;
  }
  // Legacy explore links
  if (value === "d") return "d1";
  return "a";
}
