export type ExploreLayoutId = "a" | "b" | "c";

const LAYOUT_OPTIONS: {
  id: ExploreLayoutId;
  label: string;
  hint: string;
}[] = [
  { id: "a", label: "Variant A", hint: "Production horizontal cards" },
  { id: "b", label: "Variant B", hint: "Figma reference grid" },
  { id: "c", label: "Variant C", hint: "3-column compact grid" },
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
                "rounded-full px-4 py-2 text-xs font-semibold transition-colors md:px-5 md:text-sm",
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
  if (value === "b" || value === "c") return value;
  return "a";
}
