"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { BOOKING_SERVICES, TIME_SLOTS, type ServiceId } from "./data";
import s from "./nitida.module.css";

const EVENT = "nitida:servicio";

/** Deja elegido un servicio en el formulario desde otra parte de la página. */
export const selectService = (id: ServiceId) =>
  window.dispatchEvent(new CustomEvent<ServiceId>(EVENT, { detail: id }));

interface Day {
  iso: string;
  weekday: string;
  date: string;
  full: string;
}

/** Domingos y feriados fijos (mes-día) sin atención. */
const CLOSED = ["1-1", "5-1", "7-28", "7-29", "12-25"];

function nextDays(count: number): Day[] {
  const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("es-PE", o);
  const weekday = fmt({ weekday: "short" });
  const date = fmt({ day: "numeric", month: "short" });
  const full = fmt({ weekday: "long", day: "numeric", month: "long" });
  const days: Day[] = [];
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  while (days.length < count) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0 || CLOSED.includes(`${d.getMonth() + 1}-${d.getDate()}`)) continue;
    days.push({
      iso: `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`,
      weekday: weekday.format(d).replace(".", ""),
      date: date.format(d).replace(".", ""),
      full: full.format(d),
    });
  }
  return days;
}

type Field = "service" | "day" | "time" | "name";
type Values = Record<Field, string>;
const EMPTY: Values = { service: "", day: "", time: "", name: "" };
const ORDER: Field[] = ["service", "day", "time", "name"];

function validate(v: Values): Partial<Values> {
  const e: Partial<Values> = {};
  if (!v.service) e.service = "Elija un servicio.";
  if (!v.day) e.day = "Elija un día.";
  if (!v.time) e.time = "Elija una hora.";
  if (v.name.trim().length < 2) e.name = "Escriba su nombre.";
  return e;
}

export function BookingForm() {
  const [days, setDays] = useState<Day[]>([]);
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Values>>({});
  const [done, setDone] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    setDays(nextDays(6));
    const onSelect = (e: Event) => {
      const service = (e as CustomEvent<ServiceId>).detail;
      setDone(false);
      setValues((v) => ({ ...v, service }));
      setErrors((x) => ({ ...x, service: undefined }));
    };
    window.addEventListener(EVENT, onSelect);
    return () => window.removeEventListener(EVENT, onSelect);
  }, []);

  useEffect(() => {
    if (done) result.current?.focus();
  }, [done]);

  const set = (field: Field, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = ORDER.find((f) => found[f]);
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setDone(true);
  };

  const error = (field: Field) =>
    errors[field] && (
      <p id={`error-${field}`} className={s.error}>
        {errors[field]}
      </p>
    );
  const describe = (field: Field) => (errors[field] ? `error-${field}` : undefined);

  if (done) {
    const day = days.find((d) => d.iso === values.day)?.full;
    const service = BOOKING_SERVICES.find((x) => x.id === values.service)?.name;
    return (
      <div className={s.done}>
        <h3 ref={result} tabIndex={-1}>
          Así se vería su cita, {values.name.trim()}
        </h3>
        <p>
          {service}, {day} a las {values.time}.
        </p>
        <p className={s.doneNote}>Demostración: no se envió ni guardó ningún dato.</p>
        <button
          type="button"
          className={`${s.btn} ${s.btnBlue}`}
          onClick={() => {
            setValues(EMPTY);
            setDone(false);
          }}
        >
          Probar otra vez
        </button>
      </div>
    );
  }

  return (
    <form ref={form} className={s.form} onSubmit={submit} noValidate>
      <div className={s.field}>
        <label htmlFor="reserva-servicio">Servicio</label>
        <select
          id="reserva-servicio"
          name="service"
          value={values.service}
          onChange={(e) => set("service", e.target.value)}
          aria-invalid={!!errors.service}
          aria-describedby={describe("service")}
        >
          <option value="">Seleccione…</option>
          {BOOKING_SERVICES.map((x) => (
            <option key={x.id} value={x.id}>
              {x.name}
            </option>
          ))}
        </select>
        {error("service")}
      </div>

      <fieldset className={s.field} aria-describedby={describe("day")}>
        <legend>Día</legend>
        <div className={s.slots}>
          {days.length === 0 && <p className={s.slotsWait}>Los días disponibles se calculan al abrir la página.</p>}
          {days.map((d) => (
            <label key={d.iso} className={s.slot}>
              <input
                type="radio"
                name="day"
                value={d.iso}
                checked={values.day === d.iso}
                onChange={() => set("day", d.iso)}
              />
              <span>
                <b>{d.weekday}</b> {d.date}
              </span>
            </label>
          ))}
        </div>
        {error("day")}
      </fieldset>

      <fieldset className={s.field} aria-describedby={describe("time")}>
        <legend>Hora</legend>
        <div className={s.slots}>
          {TIME_SLOTS.map((t) => (
            <label key={t} className={s.slot}>
              <input
                type="radio"
                name="time"
                value={t}
                checked={values.time === t}
                onChange={() => set("time", t)}
              />
              <span>{t}</span>
            </label>
          ))}
        </div>
        {error("time")}
      </fieldset>

      <div className={s.field}>
        <label htmlFor="reserva-nombre">Nombre</label>
        <input
          id="reserva-nombre"
          name="name"
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={(e) => set("name", e.target.value)}
          aria-invalid={!!errors.name}
          aria-describedby={describe("name")}
        />
        {error("name")}
      </div>

      <button type="submit" className={`${s.btn} ${s.btnBlue}`}>
        Reservar cita
      </button>
    </form>
  );
}
