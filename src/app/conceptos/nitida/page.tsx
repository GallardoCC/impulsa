import Link from "next/link";
import { ConceptRibbon } from "@/components/ConceptRibbon";
import { asset } from "@/lib/asset";
import { SmoothScroll } from "@/lib/motion";
import { BookingForm } from "./BookingForm";
import { CaseSelector } from "./CaseSelector";
import { NAV_LINKS, SERVICES, SPECIALISTS, TESTIMONIALS } from "./data";
import { Header } from "./Header";
import { HeroLens } from "./HeroLens";
import { Iris } from "./Iris";
import { ServiceLink } from "./ServiceLink";
import s from "./nitida.module.css";

const img = (name: string) => asset(`/conceptos/nitida/${name}.webp`);

export default function NitidaPage() {
  return (
    <>
      <ConceptRibbon background="#100F2E" color="#E6EEFF" />
      <a href="#contenido" className={s.skip}>
        Saltar al contenido
      </a>
      <SmoothScroll />
      <Iris />
      <Header />

      <main id="contenido">
        <section id="inicio" className={s.hero}>
          <HeroLens />
          <h1>
            <span>Su sonrisa,</span> <span>nítida.</span>
          </h1>
          <div className={s.heroCopy}>
            <p>Alineadores transparentes, escaneo digital y blanqueamiento. Primero lo ve en pantalla, después decide.</p>
            <div className={s.actions}>
              <a href="#reserva" className={`${s.btn} ${s.btnMint}`}>
                Reservar cita
              </a>
              <a href="#casos" className={`${s.btn} ${s.btnLine}`}>
                Ver casos
              </a>
            </div>
          </div>
        </section>

        <section id="clinica" className={s.clinic}>
          <h2>Una clínica donde usted también mira</h2>
          <div className={s.clinicPhoto} data-iris>
            <img src={img("clinica")} alt="Odontólogo de espaldas señala una radiografía en pantalla mientras la paciente la mira" width={1600} height={1600} loading="lazy" />
          </div>
          <div className={s.clinicText}>
            <p>
              En muchas consultas el paciente mira el techo mientras otro mira su boca. En Nítida giramos la pantalla: el
              escaneo aparece frente a usted y conversamos sobre lo que ambos estamos viendo.
            </p>
            <p>
              Trabajamos con adultos que quieren ordenar, cuidar o aclarar sus dientes sin que el tratamiento se note en
              cada reunión. Si algo no le conviene, también se lo decimos.
            </p>
          </div>
        </section>

        <section id="casos" className={s.casesBand}>
          <h2>¿Qué le gustaría mirar de cerca?</h2>
          <CaseSelector />
          <p className={s.casesNote}>
            Los dibujos son esquemas y las fotos son referenciales; no muestran resultados de pacientes. La indicación
            depende siempre de una evaluación.
          </p>
        </section>

        <section id="servicios" className={s.services}>
          <div className={s.servicesBody}>
            <h2>Lo que hacemos</h2>
            <ul>
              {SERVICES.map((x) => (
                <li key={x.id}>
                  <h3>{x.name}</h3>
                  <p>{x.text}</p>
                  <ServiceLink id={x.id} name={x.name} />
                </li>
              ))}
            </ul>
          </div>
          <div className={s.servicesPhoto}>
            <img src={img("servicios")} alt="Mujer que ríe con los ojos cerrados sobre fondo azul" width={1440} height={1800} loading="lazy" />
          </div>
        </section>

        <section id="equipo" className={s.team}>
          <div className={s.teamHead}>
            <h2>Quién lo va a atender</h2>
            <p>Imágenes referenciales. Los nombres son ficticios y no corresponden a las personas fotografiadas.</p>
          </div>
          <ul>
            {SPECIALISTS.map((p) => (
              <li key={p.name}>
                <div className={s.teamPhoto} data-iris>
                  <img src={asset(p.image)} alt={p.alt} width={1300} height={1300} loading="lazy" />
                </div>
                <div>
                  <h3>{p.name}</h3>
                  <p className={s.teamRole}>{p.role}</p>
                  <p>{p.bio}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="instalaciones" className={s.place}>
          <h2>Blanco, luz y nada de más</h2>
          <figure className={s.placeWide}>
            <img src={img("sala")} alt="Sala de atención amplia con sillón, lámpara y muebles blancos" width={1900} height={1115} loading="lazy" />
            <figcaption>Sala de atención. La pantalla queda a la altura de sus ojos cuando está sentado.</figcaption>
          </figure>
          <figure className={s.placeRound}>
            <img src={img("escaner")} alt="Escáner intraoral apoyado en su base" width={1300} height={1300} loading="lazy" data-iris />
            <figcaption>Escáner intraoral. La punta es lo único que entra en la boca.</figcaption>
          </figure>
          <figure className={s.placeTall}>
            <img src={img("espera")} alt="Sala de espera blanca con sillas oscuras y un árbol en maceta" width={1700} height={956} loading="lazy" />
            <figcaption>Sala de espera, con la luz de la mañana.</figcaption>
          </figure>
        </section>

        <section id="testimonios" className={s.quotes}>
          <h2>Cómo sonaría una visita</h2>
          {TESTIMONIALS.map((t) => (
            <figure key={t.author}>
              <blockquote>«{t.quote}»</blockquote>
              <figcaption>
                {t.author}, {t.about.toLowerCase()} <span>Testimonio de muestra</span>
              </figcaption>
            </figure>
          ))}
        </section>

        <section id="reserva" className={s.booking}>
          <div className={s.bookingHead}>
            <h2>Venga a verse</h2>
            <p>Elija servicio, día y hora. Es una demostración: nada de lo que escriba sale de su pantalla.</p>
          </div>
          <div className={s.bookingForm}>
            <BookingForm />
          </div>
        </section>
      </main>

      <footer id="contacto" className={s.footer}>
        <div className={s.footerGrid}>
          <div>
            <h2>Contacto</h2>
            <address>
              Dirección de ejemplo, Lima
              <br />
              Teléfono de ejemplo
              <br />
              Correo de ejemplo
            </address>
          </div>
          <div>
            <h2>Horario de ejemplo</h2>
            <p>De lunes a sábado, con cita previa. Los domingos cerramos.</p>
          </div>
          <nav aria-label="Pie de página">
            {NAV_LINKS.slice(0, 5).map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
            <a href="#reserva">Reservar cita</a>
          </nav>
        </div>
        <p className={s.wordmark} aria-hidden="true">
          nítida
        </p>
        <p className={s.legal}>
          Nítida es una clínica ficticia creada como concepto de diseño. <Link href="/#conceptos">Ver otros conceptos</Link>
        </p>
      </footer>
    </>
  );
}
