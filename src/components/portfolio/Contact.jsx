import { Mail, Users, Code2, ArrowUpRight } from "lucide-react";
import { profile } from "@data/profile";

const contactDefinitions = [
  { key: "email", Icon: Mail, href: (value) => `mailto:${value}` },
  { key: "linkedin", Icon: Users, href: (value) => value },
  { key: "github", Icon: Code2, href: (value) => value },
];

export function Contact() {
  const hasContact = contactDefinitions.some(
    ({ key }) => profile.contacts[key].value,
  );

  return (
    <section
      id="contact"
      className="portfolio-section-band"
      aria-labelledby="contact-heading"
    >
      <div className="section-block page-width personal-section">
        <div className="personal-section-copy" data-reveal>
          <p className="eyebrow">Contacto</p>
          <h2 id="contact-heading">Hablemos</h2>
          <p>
            Si tienes un proyecto en mente, una idea que compartir o simplemente
            quieres conversar, me encantará conocerte.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-grid">
            {contactDefinitions.map((definition) => {
              const { key, href } = definition;
              const Icon = definition.Icon;
              const contact = profile.contacts[key];
              const content = (
                <>
                  <Icon size={20} aria-hidden="true" />
                  <span>
                    <strong>{contact.label}</strong>
                    <span className="contact-value">
                      {contact.value
                        ? contact.value.replace(/^https?:\/\/(www\.)?/, "")
                        : "Disponible próximamente"}
                    </span>
                  </span>
                  {contact.value && (
                    <ArrowUpRight size={16} aria-hidden="true" />
                  )}
                </>
              );

              return contact.value ? (
                <a
                  className="portfolio-card contact-card"
                  key={key}
                  href={href(contact.value)}
                  {...(key === "email"
                    ? {}
                    : { target: "_blank", rel: "noopener noreferrer" })}
                >
                  {content}
                  {key !== "email" && (
                    <span className="sr-only"> (abre otra pestaña)</span>
                  )}
                </a>
              ) : (
                <div
                  className="portfolio-card contact-card contact-pending"
                  key={key}
                >
                  {content}
                </div>
              );
            })}
          </div>

          {!hasContact && (
            <p className="contact-note">
              Los canales de contacto estarán disponibles pronto.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
