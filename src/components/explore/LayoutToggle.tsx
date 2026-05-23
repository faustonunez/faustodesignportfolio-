export type ExploreLayoutId = "a" | "b" | "c";

const LAYOUT_OPTIONS: {
  id: ExploreLayoutId;
  label: string;
  hint: string;
}[] = [
  { id: "a", label: "Current", hint: "Production horizontal cards" },
  { id: "b", label: "Modular", hint: "Figma reference grid" },
  { id: "c", label: "Alt", hint: "2-column placeholder — iterate here" },
];

type LayoutToggleProps = {
  active: ExploreLayoutId;
  onChange: (layout: ExploreLayoutId) => void;
};

export function LayoutToggle({ active, onChange }: LayoutToggleProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="inline-flex rounded-full border border-brand-secondary-10 bg-white p-1 shadow-sm"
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
              onClick={() => onChange(option.id)}
              className={[
                "rounded-full px-5 py-2 text-sm font-semibold transition-colors",
                isActive
                  ? "bg-brand-secondary-60 text-white"
                  : "text-brand-secondary-40 hover:text-brand-secondary-60",
              ].join(" ")}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      <p className="text-brand-secondary-40 text-center text-sm">
        {LAYOUT_OPTIONS.find((o) => o.id === active)?.hint}
      </p>
    </div>
  );
}

export function parseLayoutParam(value: string | null): ExploreLayoutId {
  if (value === "b" || value === "c") return value;
  return "a";
}
