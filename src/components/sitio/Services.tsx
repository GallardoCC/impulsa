"use client";

import { useRef } from "react";
import { asset } from "@/lib/asset";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/motion";
import { services } from "@/data/services";

export function Services() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const imgs = gsap.utils.toArray<HTMLElement>(".services__stage img");
      const show = (i: number) => imgs.forEach((el, n) => el.classList.toggle("is-on", n === i));
      gsap.utils.toArray<HTMLElement>(".service").forEach((el, i) => {
        ScrollTrigger.create({ trigger: el, start: "top 55%", end: "bottom 55%", onToggle: (s) => s.isActive && show(i) });
      });
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 1001px)`, () => {
        gsap.fromTo(".services__stage", { rotate: -1.5, scale: 0.96 }, { rotate: 1.5, scale: 1.04, ease: "none", scrollTrigger: { trigger: ".services__grid", start: "top bottom", end: "bottom top", scrub: 1 } });
      });
    },
    { scope: root },
  );
  return (
    <section id="servicios" className="services" ref={root}>
      <div className="wrap">
        <h2 className="title">Cinco formas de quitarle peso a su negocio</h2>
        <div className="services__grid">
          <div className="services__visual" aria-hidden="true">
            <div className="services__stage">
              {services.map((s, i) => (
                <img key={s.id} src={asset(s.image)} alt="" width={1500} height={1000} loading="lazy" className={i === 0 ? "is-on" : ""} />
              ))}
            </div>
          </div>
          <div className="services__list">
            {services.map((s) => (
              <article key={s.id} id={s.id} className="service">
                <img className="service__img" src={asset(s.image)} alt={s.alt} width={1500} height={1000} loading="lazy" />
                <h3>{s.name}</h3>
                <p className="service__desc">{s.description}</p>
                <p className="service__problem">
                  <strong>El problema:</strong> {s.problem}
                </p>
                <div className="service__cols">
                  <div>
                    <h4>Lo que gana</h4>
                    <ul>
                      {s.benefits.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4>Dónde se usa</h4>
                    <ul>
                      {s.uses.map((u) => (
                        <li key={u}>{u}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
