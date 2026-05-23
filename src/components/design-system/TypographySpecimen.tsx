import type { TypographyToken } from "@/data/designSystemTokens";
import { createElement } from "react";

type TypographySpecimenProps = {
  token: TypographyToken;
};

export function TypographySpecimen({ token }: TypographySpecimenProps) {
  return (
    <div className="flex flex-col gap-2 border-b border-brand-secondary-10 py-6 last:border-b-0">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="font-lato text-sm font-semibold uppercase tracking-wide text-brand-secondary-40">
          {token.label}
        </span>
        <code className="font-lato text-xs text-brand-secondary-40">
          {token.cssNote}
        </code>
      </div>
      {createElement(token.element, null, token.sample)}
    </div>
  );
}
