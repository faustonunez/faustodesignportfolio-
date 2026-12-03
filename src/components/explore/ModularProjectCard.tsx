import { useEffect, useRef, useState } from "react";
import type { ExploreGridItem, ExploreGridSpan } from "@/types/exploreGridItem";


type ModularProjectCardProps = {
  item: ExploreGridItem;
  span: ExploreGridSpan;
  density?: "default" | "compact";
  scrollReveal?: boolean;
  cardIndex?: number;
};

export function ModularProjectCard({
  item,
  span,
  density = "default",
  scrollReveal = false,
  cardIndex = 0,
}: ModularProjectCardProps) {
  const { company, title, image, video, link, badges, imageClassName, imageAspect } = item;

  const [videoError, setVideoError] = useState(false);
  const showVideo = Boolean(video) && !videoError;
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasPlayedRef = useRef(false);
  const articleRef = useRef<HTMLElement>(null);

  // Video: play once on first viewport entry, replay on hover
  useEffect(() => {
    if (!showVideo || !videoRef.current) return;
    const el = videoRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasPlayedRef.current) {
          hasPlayedRef.current = true;
          el.currentTime = 0;
          el.play().catch(() => {});
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [showVideo]);

  // Scroll reveal: fires once per card, never resets.
  // Delayed 2s so hero animation finishes before cards begin revealing.
  useEffect(() => {
    if (!scrollReveal || !articleRef.current) return;
    const el = articleRef.current;
    const stagger = (cardIndex % 2) * 130;
    let observer: IntersectionObserver;

    const startObserving = () => {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => el.classList.add("is-revealed"), stagger);
            observer.disconnect();
          }
        },
        { threshold: 0.14 },
      );
      observer.observe(el);
    };

    const timer = setTimeout(startObserving, 2000);
    return () => {
      clearTimeout(timer);
      observer?.disconnect();
    };
  }, [scrollReveal, cardIndex]);

  const handleMouseEnter = () => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = 0;
    videoRef.current.play().catch(() => {});
  };

  const effectiveSpan = imageAspect ?? span;
  const aspectClass =
    effectiveSpan === "half"
      ? "aspect-[717/403]"
      : effectiveSpan === "featured"
        ? "aspect-[671/372]"
        : "aspect-[1673/941]";

  const body = (
    <article
      ref={articleRef}
      className={`group flex w-full flex-col overflow-hidden${scrollReveal ? " card-reveal" : ""}`}
      onMouseEnter={handleMouseEnter}
    >
      {/* Image / video container */}
      <div className={`relative w-full bg-brand-secondary-10 ${aspectClass}`}>
        {showVideo ? (
          <div className="absolute inset-0 flex items-center justify-center p-8 md:p-10">
            <video
              ref={videoRef}
              src={video}
              muted
              playsInline
              loop={false}
              onError={() => setVideoError(true)}
              onEnded={(e) => {
                e.currentTarget.currentTime = 0;
                e.currentTarget.pause();
              }}
              className="block max-h-full max-w-full rounded shadow-[0_4px_20px_rgba(0,0,0,0.12)]"
            />
          </div>
        ) : image ? (
          <img
            src={image}
            alt={title}
            className={[
              "absolute inset-0 m-auto max-h-[88%] max-w-[92%] object-contain",
              "",
              imageClassName ?? "",
            ].join(" ")}
          />
        ) : null}
      </div>

      {/* Meta */}
      <div className="flex flex-col gap-4 pr-8 pt-6">
        <div className="flex flex-col gap-2">
          <p className="card-meta-tags font-lato text-base uppercase leading-none tracking-[0.3em] text-brand-secondary-40">
            {company}
          </p>
          <div className="card-meta-title relative">
            <span
              className="card-arrow absolute -left-5 top-0 inline-flex text-lg font-light leading-snug opacity-0"
              style={{
                transform: "translateX(-8px)",
                transition: "transform 0.35s cubic-bezier(0.34,1.56,0.64,1), opacity 0.25s ease",
              }}
            >
              →
            </span>
            <h5
              className="font-acumin font-semibold leading-snug text-brand-secondary-100-text"
              style={{ transition: "transform 0.35s cubic-bezier(0.34,1.56,0.64,1)" }}
            >
              {title}
            </h5>
          </div>
        </div>

        {badges.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {badges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-brand-secondary-10 px-3 py-1 font-lato text-base text-brand-secondary-40"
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
  const className = "block h-full min-w-0";

  if (isExternal) {
    return (
      <a href={link} target="_blank" rel="noopener noreferrer" className={className}>
        {body}
      </a>
    );
  }

  return (
    <a href={link} className={className}>
      {body}
    </a>
  );
}
