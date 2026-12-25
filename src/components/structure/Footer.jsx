import { profile } from "@data/profile";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-bottom">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>Hecho con React y GSAP</span>
        <a href="#home">Volver al inicio ↑</a>
      </div>
    </footer>
  );
}
