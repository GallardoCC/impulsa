"use client";

import { gsap, useGSAP, MOTION_OK } from "@/lib/motion";

/** Las fotos circulares se abren como un diafragma al entrar en pantalla. */
export function Iris() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.utils.toArray<HTMLElement>("[data-iris]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "circle(30% at 50% 50%)" },
          {
            clipPath: "circle(50% at 50% 50%)",
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 95%", end: "center 60%", scrub: 0.4 },
          },
        );
      });
    });
    return () => mm.revert();
  });
  return null;
}
