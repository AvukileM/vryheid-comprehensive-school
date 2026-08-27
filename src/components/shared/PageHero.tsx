type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function PageHero({
  eyebrow,
  title,
  description
}: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {description ? <p>{description}</p> : null}
      </div>
    </section>
  );
}
