"use client";

import { useState } from "react";
import Link from "next/link";
import { asset } from "@/lib/asset";
import { featured, projects, type Category } from "@/data/projects";

const filters: ("Todos" | Category)[] = ["Todos", "Web y aplicaciones", "Inteligencia artificial", "Sistemas y datos"];

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Todos");
  const main = featured.map((s) => projects.find((p) => p.slug === s)!);
  const list = projects.filter((p) => filter === "Todos" || p.category === filter);
  return (
    <section id="proyectos" className="projects">
      <div className="wrap">
        <h2 className="title">Lo que ya hemos construido</h2>
        <p className="projects__lead">
          Desarrollos propios del equipo, con su estado real: algunos están en uso, otros en desarrollo y otros fueron investigación. No los presentamos como trabajos para clientes.
        </p>
        <div className="projects__featured">
          {main.map((p) => {
            const shot = p.shots[0];
            const tall = shot.h > shot.w;
            return (
              <Link key={p.slug} href={`/proyectos/${p.slug}/`} className={`feature ${tall ? "feature--tall" : ""}`}>
                <span className="feature__frame">
                  <img src={asset(shot.src)} alt={shot.alt} width={shot.w} height={shot.h} loading="lazy" />
                </span>
                <span className="feature__title">{p.title}</span>
                <span className="feature__text">{p.summary}</span>
              </Link>
            );
          })}
        </div>
        <div className="projects__bar">
          <h3>Todos los proyectos</h3>
          <div className="filters" role="group" aria-label="Filtrar proyectos por categoría">
            {filters.map((f) => (
              <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
                {f}
              </button>
            ))}
          </div>
        </div>
        <ul className="projects__list" aria-live="polite">
          {list.map((p) => (
            <li key={p.slug}>
              <Link href={`/proyectos/${p.slug}/`}>
                <span className="row__title">{p.title}</span>
                <span className="row__text">{p.summary}</span>
                <span className="row__status">{p.status}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
