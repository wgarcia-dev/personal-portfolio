import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Navbar } from "@components/structure/Navbar";
import { WorkspacePreview } from "@components/portfolio/WorkspacePreview";
import { profile } from "@data/profile";

export function Header() {
  return (
    <>
      <Navbar />
      <header id="home" className="hero page-width">
        <div className="hero-copy">
          <p className="eyebrow" data-intro>{profile.role}</p>
          <h1 data-intro>
            Hola, soy
            <br />
            {profile.name}
          </h1>
          <p className="hero-description" data-intro>
            {profile.introduction}
          </p>
          <div className="hero-actions" data-intro>
            <a href="#projects" className="btn-primary">
              Ver proyectos <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a href="#about" className="btn-secondary">
              Sobre mí <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <WorkspacePreview />
        <div className="hero-bottom">
          <span>Portfolio personal / {new Date().getFullYear()}</span>
          <a href="#projects">
            Conoce mi trabajo <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
      </header>
    </>
  );
}
