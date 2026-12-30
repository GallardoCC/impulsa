"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/motion";
import { steps } from "@/data/services";

export function Process() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(".process__fill", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".process__steps", start: "top 65%", end: "bottom 65%", scrub: true } });
        gsap.utils.toArray<HTMLElement>(".step").forEach((el) => {
          gsap.fromTo(el, { opacity: 0.5 }, { opacity: 1, duration: 0.4, ease: "power1.out", scrollTrigger: { trigger: el, start: "top 65%", toggleActions: "play none none reverse" } });
        });
      });
    },
    { scope: root },
  );
  return (
    <section id="proceso" className="process" ref={root}>
      <div className="wrap process__grid">
        <div className="process__head">
          <h2 className="title">De la primera conversación a la entrega</h2>
          <p>Seis pasos. En cada uno usted sabe qué está pasando y qué sigue.</p>
        </div>
        <div className="process__steps">
          <div className="process__line" aria-hidden="true">
            <span className="process__fill" />
          </div>
          <ol>
          {steps.map((s, i) => (
            <li key={s.name} className="step">
              <span className="step__n">{i + 1}</span>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
