"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/motion";
import { asset } from "@/lib/asset";
import { CASES } from "./data";
import { selectService } from "./BookingForm";
import { TeethDiagram } from "./TeethDiagram";
import s from "./nitida.module.css";

export function CaseSelector() {
  const [{ active, prev }, setState] = useState({ active: 0, prev: 0 });
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const item = CASES[active];

  const select = (i: number) => i !== active && setState({ active: i, prev: active });

  useGSAP(
    () => {
      if (active === prev) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          `[data-case="${active}"]`,
          { clipPath: "circle(0% at 50% 50%)" },
          { clipPath: "circle(72% at 50% 50%)", duration: 0.7, ease: "power3.out" },
        );
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [active], revertOnUpdate: true },
  );

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = CASES.length;
    const next = {
      ArrowRight: (i + 1) % n,
      ArrowDown: (i + 1) % n,
      ArrowLeft: (i - 1 + n) % n,
      ArrowUp: (i - 1 + n) % n,
      Home: 0,
      End: n - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  };

  return (
    <div ref={root} className={s.cases}>
      <div role="tablist" aria-label="Motivo de consulta" className={s.caseTabs}>
        {CASES.map((c, i) => (
          <button
            key={c.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`caso-${c.id}`}
            aria-selected={i === active}
            aria-controls="caso-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => select(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id="caso-panel" aria-labelledby={`caso-${item.id}`} className={s.casePanel}>
        <div className={s.caseOptics}>
          <div className={s.casePhoto}>
            {CASES.map((c, i) => (
              <img
                key={c.id}
                data-case={i}
                src={asset(c.image)}
                alt={i === active ? c.alt : ""}
                aria-hidden={i !== active}
                width={1600}
                height={1200}
                loading="lazy"
                style={{ zIndex: i === active ? 2 : i === prev ? 1 : 0 }}
              />
            ))}
          </div>
          <div className={s.caseDiagram}>
            <TeethDiagram id={item.id} label={item.diagram} />
          </div>
        </div>
        <div className={s.caseCopy}>
          <h3>{item.title}</h3>
          <p>{item.what}</p>
          <p>{item.how}</p>
          <p className={s.caseLimit}>{item.limit}</p>
          <a href="#reserva" className={`${s.btn} ${s.btnBlue}`} onClick={() => selectService(item.service)}>
            Reservar para revisarlo
          </a>
        </div>
      </div>

      <noscript>
        {CASES.slice(1).map((c) => (
          <div key={c.id} className={s.caseCopy}>
            <h3>
              {c.label}: {c.title}
            </h3>
            <p>{c.what}</p>
            <p>{c.how}</p>
            <p className={s.caseLimit}>{c.limit}</p>
          </div>
        ))}
      </noscript>
    </div>
  );
}
