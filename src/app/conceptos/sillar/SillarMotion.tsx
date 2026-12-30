"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/motion";

/**
 * Un solo momento protagonista: el arco del hero se abre hasta llenar la pantalla.
 * Aparte, los bloques de servicios se asientan una vez. Lo demás no se mueve.
 */
export function SillarMotion({ children }: { children: React.ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const wide = "(min-width: 860px)";

      const openArch = () => {
        const track = scope.current!.querySelector<HTMLElement>("[data-hero]")!;
        const arch = track.querySelector<HTMLElement>("[data-arch]")!;
        const img = track.querySelector<HTMLElement>("[data-arch-img]")!;
        track.dataset.motion = "on"; // el CSS alarga el tramo y fija el escenario

        gsap
          .timeline({
            defaults: { ease: "none", duration: 1 },
            scrollTrigger: {
              trigger: track,
              start: "top top+=72",
              end: "bottom bottom",
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          })
          .fromTo(
            arch,
            { clipPath: () => getComputedStyle(track).getPropertyValue("--arch").trim() },
            { clipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)", ease: "power1.inOut" },
            0,
          )
          .fromTo(
            img,
            {
              x: 0,
              xPercent: () => parseFloat(getComputedStyle(track).getPropertyValue("--shift")),
              scale: () => parseFloat(getComputedStyle(track).getPropertyValue("--zoom")),
            },
            { x: 0, xPercent: 0, scale: 1, ease: "power1.inOut" },
            0,
          )
          .to("[data-hero-stone]", { opacity: 0, duration: 0.45 }, 0.1)
          .to("[data-hero-copy]", { autoAlpha: 0, y: -40, duration: 0.3 }, 0.08)
          .to({}, { duration: 0.18 }); // la sala completa se queda un instante

        return () => {
          delete track.dataset.motion;
        };
      };

      mm.add(`${MOTION_OK} and ${wide}`, openArch);
      mm.add(`${MOTION_OK} and (max-width: 859.98px)`, openArch);

      mm.add(`${MOTION_OK} and ${wide}`, () => {
        gsap.from("[data-block]", {
          y: (i) => 28 + (i % 3) * 22,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.05,
          scrollTrigger: { trigger: "[data-wall]", start: "top 78%", once: true },
        });
      });
    },
    { scope },
  );

  return <div ref={scope}>{children}</div>;
}
