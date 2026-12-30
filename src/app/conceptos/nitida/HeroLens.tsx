"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/motion";
import { asset } from "@/lib/asset";
import s from "./nitida.module.css";

/**
 * Dos capas ya generadas: abajo el retrato desenfocado, arriba el nítido recortado con clip-path.
 * La posición de la lente vive en --x / --y; sin JavaScript queda quieta sobre la sonrisa.
 */
export function HeroLens() {
  const frame = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = frame.current;
    const hero = el?.closest("section");
    if (!el || !hero) return;

    const mm = gsap.matchMedia();
    const write = (x: number, y: number) => {
      el.style.setProperty("--x", `${x}px`);
      el.style.setProperty("--y", `${y}px`);
    };
    const reset = () => {
      el.style.removeProperty("--x");
      el.style.removeProperty("--y");
    };
    // Centro de la boca dentro de la fotografía
    const home = () => ({ x: el.clientWidth * 0.42, y: el.clientHeight * 0.55 });

    mm.add(`${MOTION_OK} and (hover: hover) and (pointer: fine)`, () => {
      const pos = home();
      const render = () => write(pos.x, pos.y);
      const toX = gsap.quickTo(pos, "x", { duration: 0.55, ease: "power3", onUpdate: render });
      const toY = gsap.quickTo(pos, "y", { duration: 0.55, ease: "power3", onUpdate: render });
      const go = (p: { x: number; y: number }) => {
        toX(p.x);
        toY(p.y);
      };
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        go({ x: e.clientX - r.left, y: e.clientY - r.top });
      };
      const leave = () => go(home());
      hero.addEventListener("pointermove", move);
      hero.addEventListener("pointerleave", leave);
      window.addEventListener("resize", leave);
      return () => {
        hero.removeEventListener("pointermove", move);
        hero.removeEventListener("pointerleave", leave);
        window.removeEventListener("resize", leave);
        reset();
      };
    });

    mm.add(`${MOTION_OK} and (hover: none), ${MOTION_OK} and (pointer: coarse)`, () => {
      const p = { t: 0 };
      const render = () => {
        const w = el.clientWidth;
        const h = el.clientHeight;
        // Recorre la sonrisa de comisura a comisura, siguiendo su curva
        write(w * (0.34 + 0.3 * p.t), h * (0.58 - 0.12 * p.t));
      };
      gsap.to(p, {
        t: 1,
        ease: "none",
        onUpdate: render,
        scrollTrigger: { trigger: hero, start: "top top", end: "bottom 35%", scrub: 0.5, onRefresh: render },
      });
      return reset;
    });

    return () => mm.revert();
  });

  return (
    <div ref={frame} className={s.lens}>
      <img
        className={s.lensBlur}
        src={asset("/conceptos/nitida/hero-borrosa.webp")}
        alt=""
        width={1000}
        height={899}
      />
      <img
        className={s.lensSharp}
        src={asset("/conceptos/nitida/hero-nitida.webp")}
        alt="Primer plano de una mujer que sonríe, enfocado dentro de una lente circular"
        width={1600}
        height={1438}
        fetchPriority="high"
      />
      <span className={s.lensRing} aria-hidden="true" />
    </div>
  );
}
