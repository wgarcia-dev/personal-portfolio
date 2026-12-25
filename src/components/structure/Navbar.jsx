import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { profile } from "@data/profile";

const links = [
  { href: "#home", label: "Inicio" },
  { href: "#projects", label: "Proyectos" },
  { href: "#tech", label: "Stack" },
  { href: "#certificates", label: "Certificados" },
  { href: "#about", label: "Sobre mí" },
  { href: "#contact", label: "Contacto" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    const onPointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) setIsOpen(false);
    };

    const onFocusIn = (event) => {
      if (!headerRef.current?.contains(event.target)) setIsOpen(false);
    };

    const desktop = window.matchMedia("(min-width: 1101px)");
    const onResize = () => {
      if (desktop.matches) setIsOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("focusin", onFocusIn);
    desktop.addEventListener("change", onResize);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("focusin", onFocusIn);
      desktop.removeEventListener("change", onResize);
    };
  }, [isOpen]);

  return (
    <div className="site-nav" ref={headerRef}>
      <a className="skip-link" href="#main-content">
        Saltar al contenido
      </a>

      <div className="nav-inner page-width">
        <a
          className="brand"
          href="#home"
          onClick={() => setIsOpen(false)}
          aria-label={profile.name + ", inicio"}
        >
          <span className="brand-mark" aria-hidden="true">
            wg<span>_</span>
          </span>

          <span>
            {profile.name}
            <span className="brand-caption">{profile.role}</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Navegación principal">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a className="nav-cta" href="#contact">
          Hablemos <ArrowUpRight size={16} aria-hidden="true" />
        </a>

        <button
          ref={buttonRef}
          className="menu-toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Cerrar navegación" : "Abrir navegación"}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? (
            <X size={16} aria-hidden="true" />
          ) : (
            <Menu size={16} aria-hidden="true" />
          )}
        </button>
      </div>

      <nav
        id="mobile-menu"
        className="mobile-nav page-width"
        hidden={!isOpen}
        aria-label="Navegación móvil"
      >
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setIsOpen(false)}>
            {link.label}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        ))}
      </nav>
    </div>
  );
}
