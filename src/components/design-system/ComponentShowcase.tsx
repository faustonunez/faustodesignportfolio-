import type { ReactNode } from "react";

type ComponentShowcaseProps = {
  title: string;
  description?: string;
  children: ReactNode;
};

export function ComponentShowcase({
  title,
  description,
  children,
}: ComponentShowcaseProps) {
  return (
    <div className="flex flex-col gap-3">
      <div>
        <h3 className="font-acumin text-xl font-black text-brand-secondary-100-text">
          {title}
        </h3>
        {description && (
          <p className="mt-1 font-lato text-sm text-brand-secondary-40">
            {description}
          </p>
        )}
      </div>
      <div className="rounded-xl border border-brand-secondary-10 bg-brand-greys-20 p-6 md:p-8">
        {children}
      </div>
    </div>
  );
}
