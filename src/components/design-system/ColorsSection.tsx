import { BRAND_COLORS } from "@/data/designSystemTokens";
import { TokenSwatch } from "./TokenSwatch";

const GROUP_LABELS: Record<string, string> = {
  primary: "Primary",
  secondary: "Secondary",
  tertiary: "Tertiary",
  greys: "Greys",
};

export function ColorsSection() {
  const groups = ["primary", "secondary", "tertiary", "greys"] as const;

  return (
    <section id="colors" className="scroll-mt-28">
      <h2 className="mb-2">Colors</h2>
      <p className="mb-6 max-w-2xl font-lato text-brand-secondary-60">
        Brand palette from{" "}
        <code className="text-sm">tailwind.config.js</code>. Legacy{" "}
        <code className="text-sm">light.*</code> / <code className="text-sm">dark.*</code>{" "}
        and shadcn HSL variables in <code className="text-sm">:root</code> are
        secondary; case-study dark mode uses the <code className="text-sm">.dark</code>{" "}
        class on specific routes.
      </p>

      <div className="flex flex-col gap-10">
        {groups.map((group) => (
          <div key={group}>
            <h3 className="mb-4 font-acumin text-lg font-black text-brand-secondary-100-text">
              {GROUP_LABELS[group]}
            </h3>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {BRAND_COLORS.filter((t) => t.group === group).map((token) => (
                <TokenSwatch key={token.name} token={token} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
