"use client";

import { useEffect, useRef, useState } from "react";
import { SERVICES, SPECIES, TIME_SLOTS, type ServiceId } from "./data";
import { useVisit } from "./KuskaContext";
import { Face } from "./KuskaIcons";
import styles from "./kuska.module.css";

type Field = "mascota" | "servicio" | "dia" | "hora" | "nombre";
type Errors = Partial<Record<Field, string>>;
interface Day {
  value: string;
  weekday: string;
  date: string;
  long: string;
}

const ORDER: Field[] = ["mascota", "servicio", "dia", "hora", "nombre"];

/** Feriados de fecha fija (mes-día) en los que no se ofrece cita. */
const HOLIDAYS = ["1-1", "5-1", "7-28", "7-29", "12-25"];

/** Próximos seis días de atención, desde mañana, sin domingos ni feriados fijos. */
function nextDays(): Day[] {
  const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("es-PE", o);
  const cursor = new Date();
  const days: Day[] = [];
  while (days.length < 6) {
    cursor.setDate(cursor.getDate() + 1);
    if (cursor.getDay() === 0) continue;
    if (HOLIDAYS.includes(`${cursor.getMonth() + 1}-${cursor.getDate()}`)) continue;
    days.push({
      value: `${cursor.getFullYear()}-${cursor.getMonth() + 1}-${cursor.getDate()}`,
      weekday: fmt({ weekday: "short" }).format(cursor).replace(".", ""),
      date: fmt({ day: "numeric", month: "short" }).format(cursor).replace(".", ""),
      long: fmt({ weekday: "long", day: "numeric", month: "long" }).format(cursor),
    });
  }
  return days;
}

export function KuskaBooking() {
  const { species, setSpecies, service, setService } = useVisit();
  const [days, setDays] = useState<Day[]>([]);
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");
  const [pet, setPet] = useState("");
  const [person, setPerson] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => setDays(nextDays()), []);
  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);

  const clear = (field: Field) =>
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: Errors = {};
    if (!pet.trim()) next.mascota = "Escriba el nombre de su mascota.";
    if (!service) next.servicio = "Elija el servicio que necesita.";
    if (!day) next.dia = "Elija un día para la visita.";
    if (!time) next.hora = "Elija una hora.";
    if (person.trim().length < 2) next.nombre = "Escriba su nombre para saber a quién esperamos.";
    setErrors(next);
    const first = ORDER.find((f) => next[f]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setDone(true);
  };

  if (done) {
    const chosen = SERVICES.find((s) => s.id === service);
    return (
      <div className={`${styles.form} ${styles.done}`}>
        <Face species={species} className={styles.doneFace} />
        <h3 ref={doneRef} tabIndex={-1} className={styles.doneTitle}>
          Listo, {person.trim()}. Vengan los dos.
        </h3>
        <p>
          {pet.trim()} ({species}) y usted: {chosen?.book.replace("Reservar ", "")} el{" "}
          {days.find((d) => d.value === day)?.long}, a las {time}.
        </p>
        <p className={styles.demo}>Demostración: no se envió ni guardó ningún dato.</p>
        <button
          type="button"
          className={styles.button}
          onClick={() => {
            setDay("");
            setTime("");
            setPet("");
            setPerson("");
            setService("");
            setDone(false);
          }}
        >
          Hacer otra reserva
        </button>
      </div>
    );
  }

  const errorFor = (field: Field) =>
    errors[field] ? (
      <p id={`error-${field}`} className={styles.error}>
        {errors[field]}
      </p>
    ) : null;
  const aria = (field: Field) => ({
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `error-${field}` : undefined,
  });

  return (
    <form ref={formRef} className={styles.form} onSubmit={onSubmit} noValidate>
      <fieldset className={styles.field}>
        <legend>¿Quién viene?</legend>
        <div className={styles.petRow}>
          {SPECIES.map((item) => (
            <label key={item.id} className={styles.petOption}>
              <input
                type="radio"
                name="tipo"
                value={item.id}
                checked={species === item.id}
                onChange={() => setSpecies(item.id)}
              />
              <span>
                <Face species={item.id} className={styles.petFace} />
                {item.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className={styles.fieldPair}>
        <div className={styles.field}>
          <label htmlFor="kuska-mascota">Nombre de su mascota</label>
          <input
            id="kuska-mascota"
            name="mascota"
            type="text"
            autoComplete="off"
            maxLength={40}
            value={pet}
            onChange={(e) => {
              setPet(e.target.value);
              clear("mascota");
            }}
            {...aria("mascota")}
          />
          {errorFor("mascota")}
        </div>
        <div className={styles.field}>
          <label htmlFor="kuska-servicio">Servicio</label>
          <select
            id="kuska-servicio"
            name="servicio"
            value={service}
            onChange={(e) => {
              setService(e.target.value as ServiceId | "");
              clear("servicio");
            }}
            {...aria("servicio")}
          >
            <option value="">Elija uno</option>
            {SERVICES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          {errorFor("servicio")}
        </div>
      </div>

      <fieldset className={styles.field} aria-describedby={errors.dia ? "error-dia" : undefined}>
        <legend>Día</legend>
        <div className={styles.dayGrid}>
          {days.length === 0 && <p className={styles.loading}>Cargando días disponibles…</p>}
          {days.map((d) => (
            <label key={d.value} className={styles.slot}>
              <input
                type="radio"
                name="dia"
                value={d.value}
                checked={day === d.value}
                onChange={() => {
                  setDay(d.value);
                  clear("dia");
                }}
              />
              <span>
                <b>{d.weekday}</b> {d.date}
              </span>
            </label>
          ))}
        </div>
        {errorFor("dia")}
      </fieldset>

      <fieldset className={styles.field} aria-describedby={errors.hora ? "error-hora" : undefined}>
        <legend>Hora</legend>
        <div className={styles.dayGrid}>
          {TIME_SLOTS.map((t) => (
            <label key={t} className={styles.slot}>
              <input
                type="radio"
                name="hora"
                value={t}
                checked={time === t}
                onChange={() => {
                  setTime(t);
                  clear("hora");
                }}
              />
              <span>
                <b>{t}</b>
              </span>
            </label>
          ))}
        </div>
        {errorFor("hora")}
      </fieldset>

      <div className={styles.field}>
        <label htmlFor="kuska-nombre">Su nombre</label>
        <input
          id="kuska-nombre"
          name="nombre"
          type="text"
          autoComplete="name"
          maxLength={60}
          value={person}
          onChange={(e) => {
            setPerson(e.target.value);
            clear("nombre");
          }}
          {...aria("nombre")}
        />
        {errorFor("nombre")}
      </div>

      <button type="submit" className={styles.button}>
        Reservar cita
      </button>
      <p className={styles.formNote}>Es una demostración: nada de lo que escriba sale de esta página.</p>
    </form>
  );
}
