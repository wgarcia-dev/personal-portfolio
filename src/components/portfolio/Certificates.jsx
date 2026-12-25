import { ArrowUpRight } from "lucide-react";
import { certificates } from "@data/certificates";
import { SectionHeading } from "@components/ui/SectionHeading";

const certificateDateFormat = new Intl.DateTimeFormat("es-EC", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function Certificates() {
  return (
    <section
      id="certificates"
      className="portfolio-section-band"
      aria-labelledby="certificates-heading"
    >
      <div className="section-block page-width">
        <SectionHeading
          id="certificates-heading"
          label="Certificados"
          title="Formación complementaria"
          description="Cursos y formación para seguir ampliando mis conocimientos."
        />

        <div className="certificate-grid">
          {certificates.map((certificate) => (
            <article
              className="portfolio-card certificate-card"
              key={certificate.id}
            >
              <a
                className="certificate-cover"
                href={certificate.documentUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Abrir certificado de ${certificate.title} en PDF (otra pestaña)`}
              >
                <img
                  src={certificate.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </a>

              <div className="portfolio-card-body">
                <h3>{certificate.title}</h3>
                <p className="certificate-meta">
                  {certificate.issuer} ·{" "}
                  <time dateTime={certificate.date}>
                    {certificateDateFormat.format(new Date(certificate.date))}
                  </time>
                </p>

                <a
                  className="text-action"
                  href={certificate.documentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver certificado (PDF){" "}
                  <ArrowUpRight size={16} aria-hidden="true" />
                  <span className="sr-only">
                    {" "}
                    de {certificate.title} (abre otra pestaña)
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
