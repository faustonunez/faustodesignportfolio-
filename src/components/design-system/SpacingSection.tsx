import { LAYOUT_UTILITIES, SPACING_SCALE } from "@/data/designSystemTokens";

export function SpacingSection() {
  return (
    <section id="spacing" className="scroll-mt-28">
      <h2 className="mb-2">Spacing & layout</h2>
      <p className="mb-8 max-w-2xl font-lato text-brand-secondary-60">
        Tailwind spacing tokens used across the site, plus custom layout utilities
        from <code className="text-sm">index.css</code>.
      </p>

      <div className="mb-12">
        <h3 className="mb-4 font-acumin text-lg font-black text-brand-secondary-100-text">
          Spacing scale
        </h3>
        <div className="flex flex-col gap-3 rounded-xl border border-brand-secondary-10 bg-white p-6 md:p-8">
          {SPACING_SCALE.map((space) => (
            <div
              key={space.value}
              className="flex items-center gap-4 font-lato text-sm"
            >
              <code className="w-16 shrink-0 text-brand-secondary-60">
                {space.value}
              </code>
              <div
                className="h-4 shrink-0 rounded bg-brand-primary-50"
                style={{ width: `${space.value}px` }}
              />
              <span className="text-brand-secondary-40">
                {space.pixels} — p-{space.tailwind}, gap-{space.tailwind},
                py-{space.tailwind}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-4 font-acumin text-lg font-black text-brand-secondary-100-text">
          Layout utilities
        </h3>
        <div className="flex flex-col gap-6">
          {LAYOUT_UTILITIES.map((util) => (
            <div
              key={util.className}
              className="rounded-xl border border-brand-secondary-10 bg-white p-6"
            >
              <code className="font-lato text-sm font-semibold text-brand-secondary-100-text">
                .{util.className}
              </code>
              <p className="mt-2 font-lato text-sm text-brand-secondary-60">
                {util.description}
              </p>
              <div className="mt-4 overflow-hidden rounded-lg border border-dashed border-brand-secondary-10 bg-brand-greys-20 p-4">
                {util.className === "responsive-width" && (
                  <div className="responsive-width mx-auto border-2 border-brand-primary-50 bg-white py-4 text-center font-lato text-sm text-brand-secondary-60">
                    .responsive-width (this box)
                  </div>
                )}
                {util.className === "responsive-width-case-study" && (
                  <div className="flex justify-center">
                    <div className="responsive-width-case-study border-2 border-brand-primary-50 bg-white py-4 text-center font-lato text-sm text-brand-secondary-60">
                      .responsive-width-case-study
                    </div>
                  </div>
                )}
                {util.className === "responsive-section-y-case-study" && (
                  <div className="responsive-section-y-case-study border-2 border-brand-primary-50 bg-white text-center font-lato text-sm text-brand-secondary-60">
                    .responsive-section-y-case-study
                  </div>
                )}
                {util.className === "case-study-image-border" && (
                  <div className="flex justify-center">
                    <div className="case-study-image-border flex items-center justify-center py-8 font-lato text-sm text-brand-secondary-60">
                      .case-study-image-border
                      <div className="case-study-image-rounded-border ml-2 h-12 w-24 bg-brand-secondary-10" />
                    </div>
                  </div>
                )}
                {util.className === "case-study-image-rounded-border" && (
                  <div className="case-study-image-rounded-border mx-auto h-24 w-48 bg-brand-secondary-10" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
