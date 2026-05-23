import type { ReactNode } from "react";
import { DESIGN_SYSTEM_SECTIONS } from "@/data/designSystemTokens";

type DesignSystemLayoutProps = {
  children: ReactNode;
};

export function DesignSystemLayout({ children }: DesignSystemLayoutProps) {
  return (
    <div className="flex w-full justify-center bg-brand-primary-20 px-5 py-10 md:px-20 md:py-16">
      <div className="responsive-width flex w-full max-w-[1600px] flex-col gap-10 lg:flex-row lg:gap-16">
        <nav
          className="lg:sticky lg:top-28 lg:h-fit lg:w-48 lg:shrink-0"
          aria-label="Design system sections"
        >
          <p className="mb-3 font-lato text-xs font-semibold uppercase tracking-wide text-brand-secondary-40">
            On this page
          </p>
          <ul className="flex flex-row flex-wrap gap-2 lg:flex-col lg:gap-1">
            {DESIGN_SYSTEM_SECTIONS.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="block rounded-lg px-3 py-2 font-lato text-sm font-medium text-brand-secondary-60 transition-colors hover:bg-white/60 hover:text-brand-secondary-100-text"
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="min-w-0 flex-1 flex flex-col gap-16">{children}</div>
      </div>
    </div>
  );
}
