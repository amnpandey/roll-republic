export function SectionHeading({
  eyebrow,
  title,
  copy,
  light = false,
  as: Tag = "h2",
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  light?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-orange">
        {eyebrow}
      </p>
      <Tag
        className={`font-display mt-3 text-4xl leading-tight md:text-5xl ${
          light ? "text-ink" : "text-cream"
        }`}
      >
        {title}
      </Tag>
      {copy ? (
        <p className={`mt-4 text-base leading-7 ${light ? "text-ink/70" : "text-cream/70"}`}>
          {copy}
        </p>
      ) : null}
    </div>
  );
}
