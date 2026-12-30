"use client";

import { useEffect, useRef, useState } from "react";
import { SATURDAY_SLOTS, SERVICES, TIME_SLOTS } from "./data";
import styles from "./sillar.module.css";

interface Day {
  iso: string;
  weekday: string;
  date: string;
  full: string;
  saturday: boolean;
}

type Field = "servicio" | "dia" | "hora" | "nombre";
type Errors = Partial<Record<Field, string>>;
const ORDER: Field[] = ["servicio", "dia", "hora", "nombre"];

/** Feriados de fecha fija en Perú, como mes-día. */
const HOLIDAYS = ["1-1", "5-1", "6-7", "6-29", "7-23", "7-28", "7-29", "8-6", "8-30", "10-8", "11-1", "12-8", "12-9", "12-25"];

/** Próximos días de atención (lunes a sábado). Solo se llama en el navegador. */
function nextDays(count: number): Day[] {
  const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("es-PE", o);
  const out: Day[] = [];
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  while (out.length < count) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0 || HOLIDAYS.includes(`${d.getMonth() + 1}-${d.getDate()}`)) continue;
    out.push({
      iso: [d.getFullYear(), d.getMonth() + 1, d.getDate()].join("-"),
      weekday: fmt({ weekday: "short" }).format(d).replace(".", ""),
      date: fmt({ day: "numeric", month: "short" }).format(d).replace(".", ""),
      full: fmt({ weekday: "long", day: "numeric", month: "long" }).format(d),
      saturday: d.getDay() === 6,
    });
  }
  return out;
}

export function SillarBookingForm() {
  const [days, setDays] = useState<Day[]>([]);
  const [values, setValues] = useState<Record<Field, string>>({ servicio: "", dia: "", hora: "", nombre: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => setDays(nextDays(8)), []);

  const set = (field: Field, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  useEffect(() => {
    const onPick = (e: Event) => {
      set("servicio", (e as CustomEvent<string>).detail);
      setDone(false);
    };
    window.addEventListener("sillar:servicio", onPick);
    return () => window.removeEventListener("sillar:servicio", onPick);
  }, []);

  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);

  const day = days.find((d) => d.iso === values.dia);
  const closed = (slot: string) => Boolean(day?.saturday) && !SATURDAY_SLOTS.includes(slot);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!values.servicio) next.servicio = "Elija un servicio. Si no está seguro, marque Primera evaluación.";
    if (!values.dia) next.dia = "Elija el día de su cita.";
    if (!values.hora) next.hora = "Elija una hora.";
    if (values.nombre.trim().length < 3) next.nombre = "Escriba su nombre y apellido.";
    setErrors(next);
    const first = ORDER.find((f) => next[f]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]:not(:disabled)`)?.focus();
      return;
    }
    setDone(true);
  };

  const errorLine = (f: Field) =>
    errors[f] ? (
      <p id={`error-${f}`} className={styles.error}>
        {errors[f]}
      </p>
    ) : null;
  const described = (f: Field) => (errors[f] ? `error-${f}` : undefined);

  if (done) {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className={styles.done}>
        <h3 className={styles.doneTitle}>Así quedaría su cita, {values.nombre.trim().split(/\s+/)[0]}</h3>
        <p className={styles.doneText}>
          {SERVICES.find((s) => s.id === values.servicio)?.title}, el {day?.full} a las {values.hora}.
        </p>
        <p className={styles.doneNotice}>Demostración: no se envió ni guardó ningún dato.</p>
        <button type="button" className={styles.btnQuiet} onClick={() => setDone(false)}>
          Cambiar la cita
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={submit} noValidate className={styles.form}>
      <div>
        <label htmlFor="reserva-servicio" className={styles.label}>
          Servicio
        </label>
        <select
          id="reserva-servicio"
          name="servicio"
          className={styles.input}
          value={values.servicio}
          onChange={(e) => set("servicio", e.target.value)}
          aria-invalid={Boolean(errors.servicio)}
          aria-describedby={described("servicio")}
        >
          <option value="">Elija un servicio</option>
          {SERVICES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.title}
            </option>
          ))}
        </select>
        {errorLine("servicio")}
      </div>

      <fieldset className={styles.fieldset} aria-describedby={described("dia")}>
        <legend className={styles.label}>Día</legend>
        <div className={styles.days}>
          {days.length === 0 ? <p className={styles.daysEmpty}>Calculando los próximos días…</p> : null}
          {days.map((d) => (
            <label key={d.iso} className={styles.choice}>
              <input
                type="radio"
                name="dia"
                value={d.iso}
                checked={values.dia === d.iso}
                aria-label={d.full}
                onChange={() => {
                  set("dia", d.iso);
                  if (d.saturday && !SATURDAY_SLOTS.includes(values.hora)) setValues((v) => ({ ...v, hora: "" }));
                }}
              />
              <span>
                <small>{d.weekday}</small>
                {d.date}
              </span>
            </label>
          ))}
        </div>
        {errorLine("dia")}
      </fieldset>

      <fieldset className={styles.fieldset} aria-describedby={described("hora")}>
        <legend className={styles.label}>Hora</legend>
        <div className={styles.hours}>
          {TIME_SLOTS.map((slot) => (
            <label key={slot} className={styles.choice}>
              <input
                type="radio"
                name="hora"
                value={slot}
                checked={values.hora === slot}
                disabled={closed(slot)}
                onChange={() => set("hora", slot)}
              />
              <span>{slot}</span>
            </label>
          ))}
        </div>
        {day?.saturday ? <p className={styles.hint}>Los sábados atendemos solo por la mañana.</p> : null}
        {errorLine("hora")}
      </fieldset>

      <div>
        <label htmlFor="reserva-nombre" className={styles.label}>
          Nombre y apellido
        </label>
        <input
          id="reserva-nombre"
          name="nombre"
          type="text"
          autoComplete="name"
          className={styles.input}
          value={values.nombre}
          onChange={(e) => set("nombre", e.target.value)}
          aria-invalid={Boolean(errors.nombre)}
          aria-describedby={described("nombre")}
        />
        {errorLine("nombre")}
      </div>

      <button type="submit" className={styles.btnPrimary}>
        Reservar cita
      </button>
      <p className={styles.srOnly} role="alert">
        {Object.values(errors).some(Boolean) ? "Faltan datos en la reserva. Revise los campos marcados." : ""}
      </p>
    </form>
  );
}
