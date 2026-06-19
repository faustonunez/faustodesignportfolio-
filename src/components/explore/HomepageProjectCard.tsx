import { Fragment, useState, type ReactNode } from "react";
import type { ExploreGridItem, ExploreGridSpan } from "@/types/exploreGridItem";

// ── Card background helpers (Variant D / cardBg) ──
function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(full, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

/** Mix a channel toward white (amt>0) or black (amt<0). */
function shade(hex: string, amt: number): string {
  const { r, g, b } = hexToRgb(hex);
  const target = amt >= 0 ? 255 : 0;
  const a = Math.abs(amt);
  const mix = (c: number) => Math.round(c + (target - c) * a);
  return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
}

/** Soft diagonal gradient derived from the card's base color. */
export function cardGradient(hex: string): string {
  const light = shade(hex, 0.2);
  return `linear-gradient(155deg, ${light} 0%, ${hex} 100%)`;
}

/** Tileable fractal-noise texture as an inline SVG data URI. */
export const NOISE_BG =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export type HomepageProjectCardLayout =
  | "vertical"
  | "featuredHorizontal"
  | "stacked"
  | "horizontal";

type HomepageProjectCardProps = {
  item: ExploreGridItem;
  imageAspect?: ExploreGridSpan;
  /** Featured left column — image grows to row height; text sits below. */
  imageStretch?: boolean;
  /** D2 clean layout (Figma node 14566:19875) — smaller title, text-only tags. */
  variant?: "default" | "clean";
  /** D3 — dot separators between text-only tags. */
  tagDots?: boolean;
  /** D3 — extra spacing below featured card image. */
  featuredSpacing?: boolean;
  /** D4 — card structure (default vertical for D1–D3). */
  layout?: HomepageProjectCardLayout;
  /** Force pill style tags (used by D4 for consistency). */
  pillTags?: boolean;
  /** Wrap entire card (image + text) in a background container. */
  cardBg?: boolean;
  /** Tint the image/video container with the item's design-system color. */
  colorImageBg?: boolean;
  /** Uniform color for the image/video container, overriding per-item color. */
  imageBgColor?: string;
  /** Render clean-variant titles at 24px instead of 18px. */
  largeTitles?: boolean;
};

function imageAspectClass(aspect: ExploreGridSpan, imageStretch: boolean): string {
  if (imageStretch) {
    return "aspect-[671/372] min-h-[240px] lg:aspect-auto lg:min-h-[320px] lg:flex-1";
  }
  if (aspect === "featured") return "aspect-[671/372] min-h-[280px] md:min-h-[400px]";
  if (aspect === "half") return "aspect-[717/403]";
  return "aspect-[1673/940]";
}

type CardMetaProps = {
  company: string;
  title: string;
  badges: string[];
  isClean: boolean;
  tagDots: boolean;
  featuredTitle?: boolean;
  pillTags?: boolean;
  useH5?: boolean;
  largeTitles?: boolean;
};

const D4_CARD_SHELL =
  "overflow-hidden rounded-lg border border-brand-secondary-10 bg-brand-greys-0";
const D4_META_PADDING = "p-6";
const D4_META_PADDING_FEATURED = "p-6 lg:p-8";

type CardMetaD4Props = {
  company: string;
  title: string;
  badges: string[];
  featured?: boolean;
};

/** D4 — shared typography scale and spacing for all card layouts. */
function CardMetaD4({ company, title, badges, featured = false }: CardMetaD4Props) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <p className="font-lato text-sm uppercase leading-[14px] tracking-[0.3em] text-brand-secondary-40">
          {company}
        </p>
        <h3
          className={
            featured
              ? "font-acumin text-2xl font-black leading-tight tracking-[0.01em] text-brand-secondary-100-text group-hover:underline md:text-[28px]"
              : "font-lato text-lg font-medium leading-snug tracking-[0.01em] text-brand-secondary-100-text group-hover:underline"
          }
        >
          {title}
        </h3>
      </div>

      {badges.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {badges.map((badge) => (
            <span
              key={badge}
              className="rounded-md border border-brand-secondary-10 bg-white/80 px-2 py-1 font-lato text-sm leading-snug text-brand-secondary-60"
            >
              {badge}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function CardMeta({
  company,
  title,
  badges,
  isClean,
  tagDots,
  featuredTitle = false,
  pillTags = false,
  useH5 = false,
  largeTitles = false,
}: CardMetaProps) {
  const TitleTag = useH5 ? "h5" : "h3";
  return (
    <>
      <div className="flex flex-col gap-2">
        <p
          className={
            isClean
              ? "font-lato text-sm uppercase leading-[14px] tracking-[0.3em] text-brand-secondary-40"
              : "font-lato text-base uppercase leading-none tracking-[0.3em] text-brand-secondary-40"
          }
        >
          {company}
        </p>
        <TitleTag
          className={
            useH5
              ? "text-brand-secondary-100-text group-hover:opacity-70"
              : featuredTitle
                ? "font-acumin text-[24px] font-black leading-none tracking-[0.01em] text-brand-secondary-100-text group-hover:underline"
                : isClean
                  ? `font-lato ${largeTitles ? "text-[24px]" : "text-lg"} font-medium leading-none tracking-[0.01em] text-brand-secondary-100-text group-hover:underline`
                  : "font-acumin text-[24px] font-black leading-none tracking-[0.01em] text-brand-secondary-100-text group-hover:underline"
          }
        >
          {title}
        </TitleTag>
      </div>

      {badges.length > 0 && (
        <div
          className={
            pillTags || !isClean
              ? "flex flex-wrap gap-2.5"
              : isClean
              ? tagDots
                ? "flex flex-wrap items-center gap-y-2 pt-2"
                : "flex flex-wrap gap-x-2.5 gap-y-2 pt-2"
              : "flex flex-wrap gap-2.5"
          }
        >
          {isClean && tagDots && !pillTags
            ? badges.map((badge, index) => (
                <Fragment key={badge}>
                  {index > 0 ? (
                    <span
                      className="mx-2.5 size-1 shrink-0 rounded-full bg-brand-secondary-40/40"
                      aria-hidden
                    />
                  ) : null}
                  <span className="font-lato text-base leading-[1.4] text-brand-secondary-40">
                    {badge}
                  </span>
                </Fragment>
              ))
            : badges.map((badge) => (
                <span
                  key={badge}
                  className={
                    pillTags
                      ? "rounded-[10px] border border-brand-secondary-10 bg-white/60 px-2.5 py-2 font-lato text-base leading-[1.4] text-brand-secondary-100-text"
                      : isClean
                      ? "font-lato text-base leading-[1.4] text-brand-secondary-40"
                      : "rounded-[10px] border border-brand-secondary-10 bg-white/20 px-2.5 py-2 font-lato text-[18px] leading-[1.4] text-brand-secondary-100-text backdrop-blur-[2px]"
                  }
                >
                  {badge}
                </span>
              ))}
        </div>
      )}
    </>
  );
}

function CardMedia({
  image,
  video,
  title,
  imageClassName,
  showVideo,
  onVideoError,
  className,
}: {
  image?: string;
  video?: string;
  title: string;
  imageClassName?: string;
  showVideo: boolean;
  onVideoError: () => void;
  className: string;
}) {
  return (
    <div className={className}>
      {showVideo ? (
        <video
          src={video}
          autoPlay
          loop
          muted
          playsInline
          onError={onVideoError}
          className="h-full w-full object-contain object-top p-4"
        />
      ) : image ? (
        <img
          src={image}
          alt={title}
          className={`h-full w-full object-contain object-top p-4 ${imageClassName ?? ""}`}
        />
      ) : null}
    </div>
  );
}

/** Figma work-block-2 / work-block-6 (nodes 14538:11015, 14566:19875). */
export function HomepageProjectCard({
  item,
  imageAspect = "full",
  imageStretch = false,
  variant = "default",
  tagDots = false,
  featuredSpacing = false,
  layout = "vertical",
  pillTags = false,
  cardBg = false,
  colorImageBg = false,
  imageBgColor,
  largeTitles = false,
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
  const isClean = variant === "clean" || layout !== "vertical";
  const isD4 = layout !== "vertical";

  const linkClass = isD4
    ? "block h-full min-w-0"
    : imageStretch
      ? "block h-full min-w-0 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col"
      : "block h-full min-w-0";

  const meta = isD4 ? (
    <CardMetaD4
      company={company}
      title={title}
      badges={badges}
      featured={layout === "featuredHorizontal"}
    />
  ) : (
    <CardMeta
      company={company}
      title={title}
      badges={badges}
      isClean={isClean}
      tagDots={tagDots}
      featuredTitle={false}
      pillTags={pillTags}
      useH5={cardBg}
      largeTitles={largeTitles}
    />
  );

  let body: ReactNode;

  if (layout === "featuredHorizontal") {
    body = (
      <article
        className={`group flex w-full flex-col ${D4_CARD_SHELL} md:min-h-0 lg:min-h-[400px] lg:grid lg:grid-cols-2`}
      >
        <div
          className={`order-2 flex flex-col justify-center md:order-1 lg:order-1 ${D4_META_PADDING_FEATURED}`}
        >
          {meta}
        </div>
        <CardMedia
          image={image}
          video={video}
          title={title}
          imageClassName={imageClassName}
          showVideo={showVideo}
          onVideoError={() => setVideoError(true)}
          className="relative order-1 h-[200px] overflow-hidden border-brand-secondary-10 bg-brand-secondary-10 md:order-2 md:h-56 md:min-h-0 lg:order-2 lg:h-auto lg:min-h-[320px] lg:border-l"
        />
      </article>
    );
  } else if (layout === "stacked") {
    body = (
      <article className={`group flex h-full w-full flex-col ${D4_CARD_SHELL}`}>
        <CardMedia
          image={image}
          video={video}
          title={title}
          imageClassName={imageClassName}
          showVideo={showVideo}
          onVideoError={() => setVideoError(true)}
          className="relative h-52 shrink-0 overflow-hidden border-b border-brand-secondary-10 bg-brand-secondary-10 md:h-56"
        />
        <div className={`flex flex-1 flex-col ${D4_META_PADDING}`}>{meta}</div>
      </article>
    );
  } else if (layout === "horizontal") {
    body = (
      <article
        className={`group flex h-full w-full flex-col ${D4_CARD_SHELL} md:flex-row md:items-stretch`}
      >
        <div className={`flex flex-1 flex-col justify-center ${D4_META_PADDING}`}>
          {meta}
        </div>
        <CardMedia
          image={image}
          video={video}
          title={title}
          imageClassName={imageClassName}
          showVideo={showVideo}
          onVideoError={() => setVideoError(true)}
          className="relative h-48 shrink-0 overflow-hidden border-brand-secondary-10 bg-brand-secondary-10 md:h-auto md:min-h-[220px] md:w-[44%] md:max-w-[300px] md:border-l"
        />
      </article>
    );
  } else {
    const useColorBg = colorImageBg && !cardBg;
    const imageDiv = (
      <div
        className={`relative w-full overflow-hidden ${cardBg ? "flex-1 min-h-[400px]" : `rounded-lg ${useColorBg ? "" : "bg-brand-secondary-10 "}${imageAspectClass(effectiveAspect, imageStretch)}`}`}
        style={useColorBg ? { backgroundColor: imageBgColor ?? item.cardBgColor ?? "#FBF3EE" } : undefined}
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
    );

    const textDiv = (
      <div
        className={[
          "flex shrink-0 flex-col",
          cardBg ? "gap-3 p-6" : `pr-8 ${featuredSpacing && imageStretch ? "pt-8" : "pt-6"}`,
          !isClean && !cardBg ? "gap-4" : "",
        ].join(" ")}
      >
        {meta}
      </div>
    );

    body = (
      <article
        className={
          cardBg
            ? "group relative isolate flex h-full w-full flex-col overflow-hidden rounded-lg"
            : imageStretch
              ? "group flex w-full flex-col overflow-hidden lg:h-full lg:min-h-0 lg:flex-1"
              : "group flex w-full flex-col overflow-hidden"
        }
        style={cardBg ? { background: cardGradient(item.cardBgColor ?? "#FBF3EE") } : undefined}
      >
        {cardBg && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-[1] opacity-[0.18] mix-blend-soft-light"
            style={{ backgroundImage: NOISE_BG, backgroundSize: "180px 180px" }}
          />
        )}
        {imageDiv}
        {textDiv}
      </article>
    );
  }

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
