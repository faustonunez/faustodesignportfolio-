import { useState } from "react";
import type { ExploreGridItem, ExploreGridSpan } from "@/types/exploreGridItem";

type ModularProjectCardProps = {
  item: ExploreGridItem;
  span: ExploreGridSpan;
};

export function ModularProjectCard({ item, span }: ModularProjectCardProps) {
  const { company, title, image, video, link, badges, imageClassName } = item;
  const [videoError, setVideoError] = useState(false);
  const showVideo = Boolean(video) && !videoError;

  const aspectClass =
    span === "full" ? "aspect-[1673/941]" : "aspect-[717/403]";

  const body = (
    <article className="group flex w-full flex-col overflow-hidden">
      <div
        className={`relative w-full overflow-hidden bg-brand-secondary-10 ${aspectClass}`}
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

      <div className="flex flex-col gap-4 pt-6 pr-0 md:pr-8">
        <div className="flex flex-col gap-2">
          <p className="font-lato text-brand-secondary-40 text-base uppercase tracking-[0.3em]">
            {company}
          </p>
          <h3 className="font-acumin text-brand-secondary-100-text text-[28px] font-black leading-[1.2] tracking-wide group-hover:underline md:text-[32px]">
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
        className="block h-full"
      >
        {body}
      </a>
    );
  }

  return (
    <a href={link} className="block h-full">
      {body}
    </a>
  );
}
