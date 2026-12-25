import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// One scoped animation lifecycle for the page, independent of React renders.
export function useGsapReveal() {
  const scope = useRef(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const root = scope.current;
        const intro = root.querySelectorAll("[data-intro]");
        const terminal = root.querySelectorAll("[data-terminal-line]");
        const reveals = root.querySelectorAll("[data-reveal]");
        const animations = new Map();
        const skipIntro = Boolean(window.location.hash) || window.scrollY >= 40;

        if (skipIntro)
          gsap.set(root.querySelector(".opening-light"), { display: "none" });

        // Skip the introduction for direct links and restored scroll positions.
        if (!skipIntro) {
          gsap
            .timeline({ defaults: { ease: "power2.out" } })
            .from(
              intro,
              {
                opacity: 0.15,
                y: 8,
                duration: 0.4,
                stagger: 0.04,
                clearProps: "opacity,transform",
              },
              0.1,
            )

            .from(
              terminal,
              {
                opacity: 0.2,
                y: 6,
                duration: 0.3,
                stagger: 0.025,
                clearProps: "opacity,transform",
              },
              0.15,
            );
        }

        reveals.forEach((element) => {
          // Above-the-fold and deep-linked content stays fully visible.
          if (element.getBoundingClientRect().top < window.innerHeight * 0.94)
            return;

          const animation = gsap.from(element, {
            opacity: 0.2,
            y: 8,
            duration: 0.4,
            ease: "power2.out",
            clearProps: "opacity,transform",
            scrollTrigger: { trigger: element, start: "top 94%", once: true },
          });

          animations.set(element, animation);
        });

        const finishWithin = (target) => {
          animations.forEach((animation, element) => {
            if (element.contains(target) || target.contains(element)) {
              animation.progress(1);
              animation.scrollTrigger?.kill();
            }
          });
        };

        const onFocus = (event) => finishWithin(event.target);
        const onHashChange = () => {
          const target = document.getElementById(window.location.hash.slice(1));
          if (target) finishWithin(target);
        };

        root.addEventListener("focusin", onFocus);
        window.addEventListener("hashchange", onHashChange);

        let disposed = false;
        const initialHash = window.location.hash;

        document.fonts.ready.then(() => {
          if (disposed) return;
          ScrollTrigger.refresh();

          if (initialHash && window.location.hash === initialHash) {
            const target = document.getElementById(initialHash.slice(1));

            if (target) {
              finishWithin(target);
              target.scrollIntoView({ behavior: "instant", block: "start" });
            }
          }
        });

        return () => {
          disposed = true;
          root.removeEventListener("focusin", onFocus);
          window.removeEventListener("hashchange", onHashChange);
        };
      });

      return () => media.revert();
    },
    { scope },
  );

  return scope;
}
