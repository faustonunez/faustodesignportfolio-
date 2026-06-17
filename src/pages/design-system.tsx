import { Helmet } from "react-helmet-async";

import { ColorsSection } from "@/components/design-system/ColorsSection";
import { ComponentsSection } from "@/components/design-system/ComponentsSection";
import { DesignSystemLayout } from "@/components/design-system/DesignSystemLayout";
import { SpacingSection } from "@/components/design-system/SpacingSection";
import { TypographySection } from "@/components/design-system/TypographySection";

export function DesignSystem() {
  return (
    <div id="body" className="w-full flex justify-center">
      <Helmet>
        <title>Design System | Fausto Nuñez</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="flex w-full flex-col">
        <div className="w-full border-b border-brand-secondary-10 bg-[#FFF8E7] px-4 py-3 text-center">
          <p className="text-brand-secondary-60 text-sm font-medium">
            Internal reference — not production. Site at{" "}
            <a href="/" className="underline">
              /
            </a>
            .
          </p>
        </div>

        <header className="flex w-full justify-center border-b border-brand-secondary-10 bg-brand-greys-0 px-5 py-10 md:px-20">
          <div className="responsive-width w-full max-w-[1600px]">
            <h1 className="mb-3">Design system</h1>
            <p className="max-w-2xl font-lato text-brand-secondary-60">
              Typography, color, spacing, and production components for this
              portfolio. Bookmark{" "}
              <code className="text-sm">/design-system</code> — not linked from
              nav.
            </p>
          </div>
        </header>

        <DesignSystemLayout>
          <ColorsSection />
          <TypographySection />
          <SpacingSection />
          <ComponentsSection />
        </DesignSystemLayout>
      </div>
    </div>
  );
}
