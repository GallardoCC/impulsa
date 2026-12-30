"use client";

import { useRef } from "react";
import Link from "next/link";
import { asset } from "@/lib/asset";
import { gsap, MOTION_OK, useGSAP } from "@/lib/motion";
import { concepts } from "@/data/projects";

export function Concepts() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 1001px)`, () => {
        const cards = gsap.utils.toArray<HTMLElement>(".concept");
        cards.forEach((card, i) => {
          gsap.fromTo(card.querySelector(".concept__phone"), { y: 90 }, { y: -50, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } });
          if (i === cards.length - 1) return;
          gsap.to(card.querySelector(".concept__inner"), { scale: 0.93, ease: "none", transformOrigin: "50% 0%", scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 12%", scrub: true } });
        });
      });
    },
    { scope: root },
  );
  return (
    <section id="conceptos" className="concepts" ref={root}>
      <div className="wrap concepts__head">
        <h2 className="title">Conceptos demostrativos de diseño web</h2>
        <p>
          Tres webs completas que creamos para enseñar cómo trabajamos el diseño. Las clínicas son ficticias y ninguna es cliente nuestro. Ábralas y recórralas.
        </p>
      </div>
      {concepts.map((c) => (
        <article key={c.slug} className="concept">
          <div className="concept__inner" style={{ background: c.bg, color: c.ink }}>
            <div className="concept__text">
              <h3>{c.name}</h3>
              <p className="concept__kind">{c.kind}</p>
              <p>{c.text}</p>
              <Link href={`/conceptos/${c.slug}/`} className="btn concept__btn" style={{ background: c.ink, color: c.bg }}>
                Recorrer {c.name}
              </Link>
            </div>
            <div className="concept__shots">
              <img className="concept__desk" src={asset(`/conceptos/capturas/${c.slug}-1.webp`)} alt={`Portada de ${c.name} en computadora`} width={1440} height={900} loading="lazy" />
              <img className="concept__phone" src={asset(`/conceptos/capturas/${c.slug}-movil.webp`)} alt={`${c.name} en un celular`} width={780} height={1688} loading="lazy" />
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
