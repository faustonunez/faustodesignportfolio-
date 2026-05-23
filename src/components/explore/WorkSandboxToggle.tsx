export type ExploreContentMode = "work" | "sandbox";

type WorkSandboxToggleProps = {
  mode: ExploreContentMode;
  onChange: (mode: ExploreContentMode) => void;
};

export function WorkSandboxToggle({ mode, onChange }: WorkSandboxToggleProps) {
  return (
    <div
      className="inline-flex items-center gap-2 rounded-2xl bg-[#f0e0d3] p-4"
      role="tablist"
      aria-label="Work or Sandbox"
    >
      <button
        type="button"
        role="tab"
        aria-selected={mode === "work"}
        onClick={() => onChange("work")}
        className={[
          "rounded-2xl px-4 py-4 font-lato text-2xl leading-[1.2] transition-colors",
          mode === "work"
            ? "bg-white text-brand-secondary-60 shadow-sm"
            : "text-brand-secondary-60 hover:opacity-80",
        ].join(" ")}
      >
        Work
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={mode === "sandbox"}
        onClick={() => onChange("sandbox")}
        className={[
          "rounded-2xl px-4 py-4 font-lato text-2xl leading-[1.2] transition-colors",
          mode === "sandbox"
            ? "bg-white text-brand-secondary-60 shadow-sm"
            : "text-brand-secondary-60 hover:opacity-80",
        ].join(" ")}
      >
        Sandbox
      </button>
    </div>
  );
}
