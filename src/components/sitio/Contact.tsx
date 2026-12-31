"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { services } from "@/data/services";
import { site } from "@/data/site";

type Errors = Partial<Record<"nombre" | "mensaje", string>>;

export function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [link, setLink] = useState("");
  const form = useRef<HTMLFormElement>(null);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = (k: string) => String(data.get(k) ?? "").trim();
    const next: Errors = {};
    if (text("nombre").length < 2) next.nombre = "Escriba su nombre para saber con quién hablamos.";
    if (text("mensaje").length < 10) next.mensaje = "Cuéntenos en una frase qué necesita.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      setLink("");
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const chosen = data.getAll("servicio").join(", ");
    const lines = [
      `Hola, soy ${text("nombre")}${text("negocio") ? `, de ${text("negocio")}` : ""}.`,
      chosen && `Me interesa: ${chosen}.`,
      text("mensaje"),
    ].filter(Boolean);
    const subject = encodeURIComponent(`Consulta desde la web: ${text("negocio") || text("nombre")}`);
    const body = encodeURIComponent(lines.join("\r\n"));
    setLink(`https://mail.google.com/mail/?view=cm&fs=1&to=${site.email}&su=${subject}&body=${body}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contacto" className="contact">
      <div className="wrap contact__grid">
        <div className="contact__head">
          <h2 className="title">Cuéntenos qué quiere mejorar</h2>
          <p>Le respondemos con preguntas concretas y, si podemos ayudarle, con una propuesta por escrito.</p>
          <ul className="contact__data">
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <a href={site.instagram.url} target="_blank" rel="noreferrer">
                Instagram {site.instagram.user}
              </a>
            </li>
            <li>{site.city}</li>
          </ul>
        </div>
        <form ref={form} className="form" action={`mailto:${site.email}`} method="post" encType="text/plain" onSubmit={submit} noValidate>
          <div className="field">
            <label htmlFor="nombre">Nombre</label>
            <input id="nombre" name="nombre" autoComplete="name" maxLength={80} aria-invalid={!!errors.nombre} aria-describedby={errors.nombre ? "e-nombre" : undefined} />
            {errors.nombre && (
              <p id="e-nombre" className="field__error">
                {errors.nombre}
              </p>
            )}
          </div>
          <div className="field">
            <label htmlFor="negocio">Negocio (opcional)</label>
            <input id="negocio" name="negocio" autoComplete="organization" maxLength={80} />
          </div>
          <fieldset className="chips">
            <legend>Servicios de interés</legend>
            {services.map((s) => (
              <label key={s.id}>
                <input type="checkbox" name="servicio" value={s.name} />
                <span>{s.name}</span>
              </label>
            ))}
          </fieldset>
          <div className="field">
            <label htmlFor="mensaje">Qué necesita</label>
            <textarea id="mensaje" name="mensaje" rows={4} maxLength={700} aria-invalid={!!errors.mensaje} aria-describedby={errors.mensaje ? "e-mensaje" : undefined} />
            {errors.mensaje && (
              <p id="e-mensaje" className="field__error">
                {errors.mensaje}
              </p>
            )}
          </div>
          <button type="submit" className="btn btn--metal">
            Preparar correo
          </button>
          <p className="form__note">
            Se abrirá su correo con el mensaje listo para que usted lo envíe. Esta página no guarda sus datos. No incluya información de pacientes. <Link href="/privacidad/">Privacidad</Link>
          </p>
          <p className="form__status" role="status">
            {link && (
              <>
                Mensaje preparado. Si su correo no se abrió, <a href={link} target="_blank" rel="noreferrer">ábralo en Gmail</a>.
              </>
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
