import {
  FLUID_HEADER_NOTE,
  FONT_FAMILIES,
  TYPOGRAPHY_SCALE,
} from "@/data/designSystemTokens";
import { TypographySpecimen } from "./TypographySpecimen";

export function TypographySection() {
  return (
    <section id="typography" className="scroll-mt-28">
      <h2 className="mb-2">Typography</h2>
      <p className="mb-8 max-w-2xl font-lato text-brand-secondary-60">
        Global heading and body styles from{" "}
        <code className="text-sm">src/index.css</code> (@layer base).
      </p>

      <div className="mb-12 rounded-xl border border-brand-secondary-10 bg-white p-6 md:p-8">
        <h3 className="mb-6 font-acumin text-lg font-black text-brand-secondary-100-text">
          Type scale
        </h3>
        {TYPOGRAPHY_SCALE.map((token) => (
          <TypographySpecimen key={token.id} token={token} />
        ))}
      </div>

      <div className="mb-12">
        <h3 className="mb-4 font-acumin text-lg font-black text-brand-secondary-100-text">
          Font families
        </h3>
        <div className="flex flex-col gap-4 rounded-xl border border-brand-secondary-10 bg-white p-6 md:p-8">
          {FONT_FAMILIES.map((font) => (
            <div key={font.id} className="border-b border-brand-secondary-10 pb-4 last:border-b-0 last:pb-0">
              <span className="font-lato text-xs font-semibold uppercase tracking-wide text-brand-secondary-40">
                {font.label} — <code>{font.className}</code>
              </span>
              <p className={`mt-2 text-2xl ${font.className}`}>{font.sample}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-4 font-acumin text-lg font-black text-brand-secondary-100-text">
          Fluid header
        </h3>
        <div className="rounded-xl border border-brand-secondary-10 bg-white p-6 md:p-8">
          <p className="text-fluid-header font-acumin font-black text-brand-secondary-100-text">
            Fluid display headline
          </p>
          <code className="mt-3 block font-lato text-xs text-brand-secondary-40">
            {FLUID_HEADER_NOTE}
          </code>
        </div>
      </div>
    </section>
  );
}
