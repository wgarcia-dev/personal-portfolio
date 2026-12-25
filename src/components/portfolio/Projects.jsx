import { ArrowUpRight } from "lucide-react";
import { projects } from "@data/projects";
import { SectionHeading } from "@components/ui/SectionHeading";

export function Projects() {
  return (
    <section
      id="projects"
      className="section-block page-width"
      aria-labelledby="projects-heading"
    >
      <SectionHeading
        id="projects-heading"
        label="Proyectos"
        title="Ideas llevadas a la práctica"
      />

      {projects.map((project) => (
        <article className="portfolio-card project-card" key={project.id}>
          <div className="project-cover">
            <img
              src={project.image}
              alt={project.imageAlt}
              width={project.imageWidth}
              height={project.imageHeight}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="portfolio-card-body">
            <p className="eyebrow">{project.category}</p>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <p>{project.details}</p>

            <ul className="tag-list" aria-label="Tecnologías del proyecto">
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>

            {(project.demoUrl || project.repositoryUrl) && (
              <div className="portfolio-card-links">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ver proyecto <ArrowUpRight size={16} aria-hidden="true" />
                    <span className="sr-only"> (abre otra pestaña)</span>
                  </a>
                )}
                {project.repositoryUrl && (
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ver código <ArrowUpRight size={16} aria-hidden="true" />
                    <span className="sr-only"> (abre otra pestaña)</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}
