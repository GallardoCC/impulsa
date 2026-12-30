"use client";

import { useRef } from "react";
import Link from "next/link";
import { asset } from "@/lib/asset";
import { gsap, MOTION_OK, useGSAP } from "@/lib/motion";
import { services } from "@/data/services";

const FRAMES = 48;
const src = (i: number) => asset(`/hero/${String(i).padStart(2, "0")}.webp`);

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const ctx = canvas.current!.getContext("2d")!;
        const imgs: (HTMLImageElement | undefined)[] = [];
        const state = { frame: 0 };
        let drawn = -1;
        let alive = true;

        const draw = () => {
          let i = Math.round(state.frame);
          while (i > 0 && !imgs[i]) i--;
          if (i === drawn || !imgs[i]) return;
          ctx.drawImage(imgs[i]!, 0, 0, 960, 768);
          drawn = i;
          canvas.current!.dataset.ready = "true";
        };

        // Primero uno de cada cuatro fotogramas y luego el resto, para que el giro responda pronto.
        const order = [0, 1, 2, 3].flatMap((o) =>
          Array.from({ length: FRAMES }, (_, i) => i).filter((i) => i % 4 === o),
        );
        const loadNext = async () => {
          const i = order.shift();
          if (i === undefined || !alive) return;
          const img = new Image();
          img.src = src(i);
          try {
            await img.decode();
            imgs[i] = img;
            drawn = -1;
            draw();
          } catch {
            /* Un fotograma perdido se sustituye por el anterior. */
          }
          loadNext();
        };
        const start = () => {
          for (let n = 0; n < 4; n++) loadNext();
        };
        if (document.readyState === "complete") start();
        else window.addEventListener("load", start, { once: true });

        gsap.to(state, {
          frame: FRAMES - 1,
          ease: "none",
          onUpdate: draw,
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6 },
        });

        gsap.from(".hero__intro > *", { y: 34, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.1 });
        gsap.from(".hero__stage", { scale: 1.12, duration: 1.8, ease: "power3.out" });

        return () => {
          alive = false;
          window.removeEventListener("load", start);
        };
      });
    },
    { scope: root },
  );

  return (
    <section className="hero" ref={root} aria-label="Presentación">
      <div className="hero__sticky" aria-hidden="true">
        <div className="hero__stage">
          <picture>
            <source media="(prefers-reduced-motion: reduce)" srcSet={src(FRAMES - 1)} />
            <img src={src(0)} alt="" width={960} height={768} fetchPriority="high" />
          </picture>
          <canvas ref={canvas} width={960} height={768} />
        </div>
      </div>
      <div className="wrap hero__intro">
        <h1>Construimos la tecnología que mueve su negocio.</h1>
        <p>Páginas web, sistemas, bots y agentes de inteligencia artificial para empresas del Perú.</p>
        <div className="hero__actions">
          <Link href="/#contacto" className="btn btn--metal">
            Cuéntenos su proyecto
          </Link>
          <Link href="/#proyectos" className="btn btn--glass">
            Ver proyectos
          </Link>
        </div>
      </div>
      <div className="wrap hero__end">
        <p className="hero__line">Cada pieza, en su lugar.</p>
        <ul>
          {services.map((s) => (
            <li key={s.id}>
              <Link href={`/#${s.id}`}>{s.name}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
