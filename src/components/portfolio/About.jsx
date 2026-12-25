import { Code2, BookOpen, Users } from "lucide-react";
import { profile } from "@data/profile";

const icons = { building: Code2, learning: BookOpen, teamwork: Users };

export function About() {
  return (
    <section
      id="about"
      className="section-block page-width personal-section"
      aria-labelledby="about-heading"
    >
      <div className="personal-section-copy" data-reveal>
        <p className="eyebrow">Sobre mí</p>
        <h2 id="about-heading">La persona detrás del código</h2>
        <p>{profile.about}</p>
      </div>

      <div className="about-grid">
        {profile.interests.map((interest) => {
          const Icon = icons[interest.id] ?? Code2;

          return (
            <article className="portfolio-card about-card" key={interest.id}>
              <Icon size={20} aria-hidden="true" />
              <h3>{interest.title}</h3>
              <p>{interest.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
