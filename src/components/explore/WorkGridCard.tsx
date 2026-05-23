import type { ProjectCardConfig } from "@/data/projectCards";

type WorkGridCardProps = {
  card: ProjectCardConfig;
};

export function WorkGridCard({ card }: WorkGridCardProps) {
  const {
    image,
    title,
    subtitle,
    altText,
    badges = [],
    circleColor = "#EDEEF5",
    link,
    imageClassName = "",
  } = card;

  const content = (
    <article className="group flex h-full flex-col">
      <div
        className="relative flex min-h-[280px] flex-1 items-center justify-center overflow-hidden rounded-2xl px-6 py-10 md:min-h-[320px]"
        style={{ backgroundColor: circleColor }}
      >
        <img
          src={image}
          alt={altText ?? title}
          className={`relative z-10 max-h-[220px] w-auto max-w-[85%] object-contain md:max-h-[260px] ${imageClassName}`}
        />
      </div>
      <div className="mt-5 flex flex-col gap-2">
        <p className="text-brand-secondary-40 text-sm">{subtitle}</p>
        <h3 className="text-brand-secondary-60 text-xl font-bold leading-snug group-hover:underline md:text-2xl">
          {title}
        </h3>
        {badges.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {badges.map((badge) => (
              <span
                key={badge}
                className="inline-block rounded-lg border border-brand-secondary-10 px-2.5 py-1.5 text-sm text-brand-secondary-40"
              >
                {badge}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );

  if (link) {
    return (
      <a href={link} className="block h-full">
        {content}
      </a>
    );
  }

  return content;
}
