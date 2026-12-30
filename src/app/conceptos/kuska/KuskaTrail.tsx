"use client";

import { useEffect, useRef, useState } from "react";
import { MOTION_OK, ScrollTrigger, gsap, useGSAP } from "@/lib/motion";
import { useVisit } from "./KuskaContext";
import { PawShape } from "./KuskaIcons";
import styles from "./kuska.module.css";

interface Step {
  x: number;
  y: number;
  angle: number;
  zone: string;
}

interface Trail {
  width: number;
  height: number;
  size: number;
  steps: Step[];
}

/**
 * Calcula el recorrido sobre la maqueta real. Solo pisa dos sitios reservados sin texto:
 * el margen lateral de cada sección y la franja vacía entre una sección y la siguiente.
 */
function measure(main: HTMLElement): Trail | null {
  const box = main.getBoundingClientRect();
  const zones = [...main.querySelectorAll<HTMLElement>("[data-tramo]")].map((el) => {
    const r = el.getBoundingClientRect();
    return { name: el.dataset.tramo ?? "", top: r.top - box.top, bottom: r.bottom - box.top };
  });
  const mat = main.querySelector<HTMLElement>("[data-huella-fin]")?.getBoundingClientRect();
  if (zones.length < 2 || !mat) return null;

  const W = box.width;
  const small = W < 768;
  const pad = small ? 0 : Math.max(84, (W - 1240) / 2);
  const right = small ? W - 19 : W - Math.min(pad / 2, 72);
  const left = small ? right : Math.min(pad / 2, 72);
  const band = small ? 34 : 78;
  const size = small ? 15 : 27;
  const stride = small ? 30 : 56;

  // El camino empieza bajo las patas del perro de la portada.
  const first = zones[1].top;
  let side = right;
  const curves = [
    small
      ? `M ${W * 0.5} ${first + 26} C ${W * 0.7} ${first + 60}, ${right} ${first + 20}, ${right} ${first + 110}`
      : `M ${W * 0.66} ${first + 66} C ${W * 0.76} ${first + 120}, ${right} ${first + 40}, ${right} ${first + 190}`,
  ];

  // Baja por el margen con un vaivén leve, como quien se distrae oliendo.
  let at = first + (small ? 110 : 190);
  const stroll = (to: number) => {
    const length = to - at;
    const bends = Math.max(1, Math.round(length / 260));
    const sway = small ? 2 : 8;
    for (let k = 0; k < bends; k++) {
      const a = at + (length * k) / bends;
      const b = at + (length * (k + 1)) / bends;
      const x = side + (k % 2 ? -sway : sway);
      curves.push(` C ${x} ${a + (b - a) * 0.35}, ${x} ${a + (b - a) * 0.65}, ${side} ${b}`);
    }
    at = to;
  };

  for (let i = 2; i < zones.length; i++) {
    const y = zones[i].top;
    stroll(y - band);
    if (i === zones.length - 1) {
      const mx = mat.left - box.left + mat.width / 2;
      const my = mat.top - box.top - (small ? 8 : 16);
      const enter = small ? y + 14 : y + 20;
      curves.push(` C ${side} ${enter}, ${side - (side - mx) * 0.3} ${enter - 30}, ${(side + mx) / 2} ${enter} S ${mx} ${enter - 10}, ${mx} ${my}`);
    } else if (small) {
      const turn = W * 0.45;
      curves.push(` C ${side} ${y - 6}, ${turn} ${y - band}, ${turn} ${y} S ${side} ${y + 6}, ${side} ${y + band}`);
      at = y + band;
    } else {
      // Cruza en diagonal: sale por encima del borde y llega por debajo.
      const next = side === right ? left : right;
      const third = (next - side) / 3;
      curves.push(
        ` C ${side} ${y + 6}, ${side + third * 0.6} ${y - 58}, ${side + third} ${y - 34}` +
          ` S ${side + third * 1.6} ${y + 44}, ${side + third * 2} ${y + 34}` +
          ` S ${next} ${y - 6}, ${next} ${y + band}`,
      );
      side = next;
      at = y + band;
    }
  }

  // Mide cada curva por separado: buscar un punto en un trazado larguísimo bloquea el celular.
  const points: { x: number; y: number }[] = [];
  let from = "";
  let next = 0;
  for (const curve of curves) {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", from ? `M ${from}${curve}` : curve);
    const length = path.getTotalLength();
    for (; next <= length; next += stride) points.push(path.getPointAtLength(next));
    next -= length;
    from = curve.trim().split(/[\s,]+/).slice(-2).join(" ");
  }

  const steps = points.map((p, n): Step => {
    const before = points[Math.max(0, n - 1)];
    const after = points[Math.min(points.length - 1, n + 1)];
    const a = Math.atan2(after.y - before.y, after.x - before.x);
    const off = (n % 2 ? 1 : -1) * size * 0.4;
    const x = p.x - Math.sin(a) * off;
    const y = p.y + Math.cos(a) * off;
    const zone = zones.find((z) => y >= z.top && y < z.bottom)?.name ?? "";
    return { x, y, angle: (a * 180) / Math.PI + 90, zone };
  });
  return { width: W, height: box.height, size, steps };
}

export function KuskaTrail() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [trail, setTrail] = useState<Trail | null>(null);
  const { species } = useVisit();

  useEffect(() => {
    const main = svgRef.current?.closest("main");
    if (!main) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setTrail(measure(main)));
    };
    const observer = new ResizeObserver(update);
    observer.observe(main);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  useGSAP(
    () => {
      if (!trail || !svgRef.current) return;
      const paws = gsap.utils.toArray<SVGGElement>("[data-paso]", svgRef.current);
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const walk = { n: 0 };
        let shown = 0;
        // Mostrar y ocultar lo hace el CSS: preparar cientos de huellas desde aquí bloquea el celular.
        const svg = svgRef.current!;
        svg.dataset.camina = "";

        const render = () => {
          const n = Math.round(walk.n);
          if (n === shown) return;
          for (let i = Math.min(n, shown); i < Math.max(n, shown); i++) paws[i]?.toggleAttribute("data-visto", n > shown);
          shown = n;
        };

        // Avanza paso a paso hasta alcanzar la altura que se está leyendo.
        const follow = (self: ScrollTrigger, instant = false) => {
          const line = self.scroll() - self.start + window.innerHeight * 0.72;
          let target = trail.steps.findIndex((s) => s.y > line);
          if (target < 0 || self.progress > 0.995) target = paws.length;
          gsap.to(walk, {
            n: target,
            duration: instant ? 0 : Math.min(1.1, Math.abs(target - walk.n) * 0.07),
            ease: "none",
            overwrite: true,
            onUpdate: render,
          });
        };

        const trigger = ScrollTrigger.create({
          trigger: svgRef.current!.closest("main"),
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => follow(self),
          onRefresh: (self) => follow(self),
        });
        follow(trigger, true);
        return () => {
          gsap.killTweensOf(walk);
          delete svg.dataset.camina;
          paws.forEach((p) => p.removeAttribute("data-visto"));
        };
      });
      return () => mm.revert();
    },
    { dependencies: [trail], revertOnUpdate: true },
  );

  return (
    <svg
      ref={svgRef}
      className={styles.trail}
      data-especie={species}
      width={trail?.width ?? 0}
      height={trail?.height ?? 0}
      aria-hidden="true"
    >
      <defs>
        <g id="kuska-huella">
          <PawShape />
        </g>
      </defs>
      {trail?.steps.map((s, i) => (
        <g
          key={i}
          data-zona={s.zone}
          transform={`translate(${s.x.toFixed(1)} ${s.y.toFixed(1)}) rotate(${s.angle.toFixed(1)}) scale(${(trail.size / 24).toFixed(3)}) translate(-12 -12)`}
        >
          <g data-paso="">
            <use href="#kuska-huella" />
          </g>
        </g>
      ))}
    </svg>
  );
}
