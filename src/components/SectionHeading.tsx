export default function SectionHeading({
  eyebrow,
  title,
  description,
  light,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <span
        className={`plaque text-xs uppercase tracking-[0.2em] ${
          light ? "text-cuivre-light" : "text-cuivre"
        }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`text-balance mt-3 font-display text-3xl leading-tight sm:text-4xl ${
          light ? "text-blanc" : "text-encre"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed ${
            light ? "text-pierre/75" : "text-encre-soft"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
