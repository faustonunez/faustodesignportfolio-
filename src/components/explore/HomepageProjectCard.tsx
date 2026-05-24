import { useState } from "react";
import type { ExploreGridItem, ExploreGridSpan } from "@/types/exploreGridItem";

type HomepageProjectCardProps = {
  item: ExploreGridItem;
  imageAspect?: ExploreGridSpan;
  /** Featured left column — image grows to row height; text sits below. */
  imageStretch?: boolean;
};

function imageAspectClass(aspect: ExploreGridSpan, imageStretch: boolean): string {
  if (imageStretch) {
    return "aspect-[671/372] min-h-[240px] lg:aspect-auto lg:min-h-[320px] lg:flex-1";
  }
  if (aspect === "featured") return "aspect-[671/372] min-h-[280px] md:min-h-[400px]";
  if (aspect === "half") return "aspect-[717/403]";
  return "aspect-[1673/940]";
}

/** Figma work-block-2 (node 14538:11015) — medium title scale, tag lozenges. */
export function HomepageProjectCard({
  item,
  imageAspect = "full",
  imageStretch = false,
}: HomepageProjectCardProps) {
  const {
    company,
    title,
    image,
    video,
    link,
    badges,
    imageClassName,
    imageAspect: itemAspect,
  } = item;
  const [videoError, setVideoError] = useState(false);
  const showVideo = Boolean(video) && !videoError;
  const effectiveAspect = itemAspect ?? imageAspect;

  const linkClass = imageStretch
    ? "block h-full min-w-0 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col"
    : "block h-full min-w-0";

  const body = (
    <article
      className={
        imageStretch
          ? "group flex w-full flex-col overflow-hidden lg:h-full lg:min-h-0 lg:flex-1"
          : "group flex w-full flex-col overflow-hidden"
      }
    >
      <div
        className={`relative w-full overflow-hidden rounded-lg bg-brand-secondary-10 ${imageAspectClass(effectiveAspect, imageStretch)}`}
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

      <div className="flex shrink-0 flex-col gap-4 pr-8 pt-6">
        <div className="flex flex-col gap-2">
          <p className="font-lato text-base uppercase leading-none tracking-[0.3em] text-brand-secondary-40">
            {company}
          </p>
          <h3 className="font-acumin text-[24px] font-black leading-none tracking-[0.01em] text-brand-secondary-100-text group-hover:underline">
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
        className={linkClass}
      >
        {body}
      </a>
    );
  }

  return (
    <a href={link} className={linkClass}>
      {body}
    </a>
  );
}
