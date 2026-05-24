import { useState } from "react";
import type { ExploreGridItem, ExploreGridSpan } from "@/types/exploreGridItem";

type ModularProjectCardProps = {
  item: ExploreGridItem;
  span: ExploreGridSpan;
  /** Figma Variant C (node 14551:17782) — compact title scale. */
  density?: "default" | "compact";
};

export function ModularProjectCard({
  item,
  span,
  density = "default",
}: ModularProjectCardProps) {
  const {
    company,
    title,
    image,
    video,
    link,
    badges,
    imageClassName,
    imageAspect,
  } = item;
  const [videoError, setVideoError] = useState(false);
  const showVideo = Boolean(video) && !videoError;

  const effectiveSpan = imageAspect ?? span;
  const aspectClass =
    effectiveSpan === "half"
      ? "aspect-[717/403]"
      : effectiveSpan === "featured"
        ? "aspect-[671/372]"
        : "aspect-[1673/941]";

  const body = (
    <article className="group flex w-full flex-col overflow-hidden">
      <div
        className={`relative w-full overflow-hidden rounded-lg bg-brand-secondary-10 ${aspectClass}`}
      >
        {showVideo ? (
          <video
            src={video}
            autoPlay
            loop
            muted
            playsInline
            onError={() => setVideoError(true)}
            className="absolute inset-0 h-full w-full object-contain p-6 md:p-8"
          />
        ) : image ? (
          <img
            src={image}
            alt={title}
            className={`absolute inset-0 m-auto max-h-[88%] max-w-[92%] object-contain ${imageClassName ?? ""}`}
          />
        ) : null}
      </div>

      <div className="flex flex-col gap-4 pr-8 pt-6">
        <div className="flex flex-col gap-2">
          <p className="font-lato text-base uppercase leading-none tracking-[0.3em] text-brand-secondary-40">
            {company}
          </p>
          <h3
            className={
              density === "compact"
                ? "font-acumin text-[20px] font-black leading-[1.2] tracking-[1px] text-brand-secondary-100-text group-hover:underline"
                : "font-acumin text-[32px] font-black leading-[1.2] tracking-[0.05em] text-brand-secondary-100-text group-hover:underline"
            }
          >
            {title}
          </h3>
        </div>

        {badges.length > 0 && (
          <div className="flex flex-wrap gap-2.5">
            {badges.map((badge) => (
              <span
                key={badge}
                className="rounded-[10px] border border-brand-secondary-10 bg-white/20 px-2.5 py-2 font-lato text-[18px] leading-[1.4] text-brand-secondary-100-text backdrop-blur-[2px]"
              >
                {badge}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );

  const isExternal = link.startsWith("http");

  if (isExternal) {
    return (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full min-w-0"
      >
        {body}
      </a>
    );
  }

  return (
    <a href={link} className="block h-full min-w-0">
      {body}
    </a>
  );
}
