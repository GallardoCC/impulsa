"use client";

import { useRef } from "react";
import { asset } from "@/lib/asset";
import { gsap, MOTION_OK, useGSAP } from "@/lib/motion";

const STATEMENT =
  "IMPULSA AI es un equipo de desarrollo en Lima. Tomamos lo que hoy le quita tiempo o clientes a un negocio y lo convertimos en una herramienta clara, que su equipo entiende y usa.";

const points = [
  { t: "Qué resolvemos", d: "Mensajes sin responder, información repartida, tareas repetidas y páginas que no explican lo que usted vende." },
  { t: "Cómo lo abordamos", d: "Primero entendemos el trabajo diario. La tecnología se elige después: a veces es una web sencilla y a veces un agente de IA." },
  { t: "A qué nos comprometemos", d: "Alcance, precio y plazo por escrito. Probamos antes de entregar y le decimos con franqueza cuando algo no le conviene." },
  { t: "Hacia dónde vamos", d: "Que una empresa pequeña del Perú pueda trabajar con herramientas tan bien hechas como las de una grande." },
];

export function About() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          ".about__statement span",
          { opacity: 0.16 },
          { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: ".about__statement", start: "top 78%", end: "bottom 45%", scrub: true } },
        );
        gsap.fromTo(
          ".about__media img",
          { yPercent: -9 },
          { yPercent: 9, ease: "none", scrollTrigger: { trigger: ".about__media", start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
    },
    { scope: root },
  );
  return (
    <section id="nosotros" className="about" ref={root}>
      <div className="wrap">
        <h2 className="about__title">Quiénes somos</h2>
        <p className="about__statement">
          {STATEMENT.split(" ").map((w, i) => (
            <span key={i}>{w} </span>
          ))}
        </p>
      </div>
      <div className="about__media">
        <img src={asset("/img/nosotros.webp")} alt="El símbolo de IMPULSA AI en metal, con su última pieza a punto de encajar" width={1500} height={1000} loading="lazy" />
      </div>
      <dl className="wrap about__points">
        {points.map((p) => (
          <div key={p.t}>
            <dt>{p.t}</dt>
            <dd>{p.d}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
