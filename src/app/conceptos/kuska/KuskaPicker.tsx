"use client";

import { asset } from "@/lib/asset";
import { SERVICES, SPECIES } from "./data";
import { BookLink } from "./BookLink";
import { useVisit } from "./KuskaContext";
import { Face } from "./KuskaIcons";
import styles from "./kuska.module.css";

export function KuskaPicker() {
  const { species, setSpecies } = useVisit();

  return (
    <section
      id="quien-viene"
      className={`${styles.section} ${styles.picker}`}
      data-tramo="selector"
      data-especie={species}
      aria-labelledby="quien-viene-titulo"
    >
      <div className={styles.pickerTop}>
        <h2 id="quien-viene-titulo" className={styles.h2}>
          ¿Quién viene?
        </h2>
        <fieldset className={styles.choices}>
          <legend className={styles.srOnly}>Elija su mascota</legend>
          {SPECIES.map((item) => (
            <label key={item.id} className={styles.choice}>
              <input
                type="radio"
                name="quien-viene"
                value={item.id}
                checked={species === item.id}
                onChange={() => setSpecies(item.id)}
              />
              <span>
                <Face species={item.id} className={styles.choiceFace} />
                {item.label}
              </span>
            </label>
          ))}
        </fieldset>
      </div>

      {/* Los tres paneles comparten celda: la sección no cambia de alto al elegir. */}
      <div className={styles.panels}>
        {SPECIES.map((item) => {
          const service = SERVICES.find((s) => s.id === item.service)!;
          return (
            <div key={item.id} className={styles.panel} data-activo={species === item.id} data-panel={item.id}>
              <div className={styles.panelText}>
                <h3 className={styles.panelTitle}>{item.headline}</h3>
                <p>{item.intro}</p>
                <div className={styles.suggest}>
                  <p>
                    <strong>Le sugerimos: {service.name.toLowerCase()}.</strong> {item.reason}
                  </p>
                  <BookLink service={item.service} className={styles.button}>
                    {service.book}
                  </BookLink>
                </div>
                <h4 className={styles.tipsTitle}>Antes de salir de casa</h4>
                <ul className={styles.tips}>
                  {item.tips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>
              <img
                className={styles.panelImage}
                src={asset(item.image)}
                alt={item.imageAlt}
                width={item.width}
                height={item.height}
                loading="lazy"
              />
            </div>
          );
        })}
      </div>
      <p className={styles.srOnly} aria-live="polite">
        {`Consejos y servicio sugerido para ${species}.`}
      </p>
    </section>
  );
}
