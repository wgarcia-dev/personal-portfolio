import { Projects } from "@components/portfolio/Projects";
import { Technologies } from "@components/portfolio/Technologies";
import { Certificates } from "@components/portfolio/Certificates";
import { About } from "@components/portfolio/About";
import { Contact } from "@components/portfolio/Contact";

export function Main() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Projects />
      <Technologies />
      <Certificates />
      <About />
      <Contact />
    </main>
  );
}
