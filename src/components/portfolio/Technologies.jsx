import { technologies } from "@data/tech";
import { SectionHeading } from "@components/ui/SectionHeading";

export function Technologies() {
  return (
    <section
      id="tech"
      className="section-block page-width"
      aria-labelledby="tech-heading"
    >
      <SectionHeading
        id="tech-heading"
        label="Stack"
        title="Herramientas que uso"
        description="Lenguajes y herramientas con los que aprendo y doy forma a mis ideas."
      />

      <ul className="tech-grid">
        {technologies.map((tech) => (
          <li key={tech.id} className="tech-card">
            <div className="tech-icon" aria-hidden="true">
              {tech.svg}
            </div>

            <span>{tech.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
