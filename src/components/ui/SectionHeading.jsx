export function SectionHeading({ id, label, title, description }) {
  return (
    <div className="section-heading" data-reveal>
      <div><p className="eyebrow">{label}</p><h2 id={id}>{title}</h2></div>
      {description && <p>{description}</p>}
    </div>
  );
}
