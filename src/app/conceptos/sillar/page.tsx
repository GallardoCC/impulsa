import Link from "next/link";
import { ConceptRibbon } from "@/components/ConceptRibbon";
import { SmoothScroll } from "@/lib/motion";
import { NAV_LINKS, PHOTOS, SERVICES, SPECIALISTS, TESTIMONIALS, type Photo } from "./data";
import { ServiceReserveLink } from "./ServiceReserveLink";
import { SillarBookingForm } from "./SillarBookingForm";
import { SillarHeader } from "./SillarHeader";
import { SillarMotion } from "./SillarMotion";
import { StoneArch } from "./StoneArch";
import styles from "./sillar.module.css";

function Img({ photo, className }: { photo: Photo; className?: string }) {
  return (
    <img
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      loading="lazy"
      decoding="async"
      className={className}
    />
  );
}

export default function SillarPage() {
  return (
    <>
      <a href="#contenido" className={styles.skip}>
        Saltar al contenido
      </a>
      <ConceptRibbon background="#1D2225" color="#ECEDEB" />
      <SmoothScroll />
      <SillarMotion>
        <div id="inicio">
          <SillarHeader />

          <main id="contenido">
            <section className={styles.hero} data-hero>
              <div className={styles.stage}>
                <StoneArch />
                <div className={styles.arch} data-arch>
                  <picture>
                    <source
                      media="(max-width: 859.98px)"
                      srcSet={PHOTOS.heroMobile.src}
                      width={PHOTOS.heroMobile.width}
                      height={PHOTOS.heroMobile.height}
                    />
                    <img
                      src={PHOTOS.hero.src}
                      alt={PHOTOS.hero.alt}
                      width={PHOTOS.hero.width}
                      height={PHOTOS.hero.height}
                      fetchPriority="high"
                      className={styles.archImg}
                      data-arch-img
                    />
                  </picture>
                </div>
                <div className={styles.heroCopy} data-hero-copy>
                  <h1>Odontología labrada con calma</h1>
                  <p>
                    Restauramos dientes como se levanta un buen arco: se mide primero, se talla
                    después y cada pieza sostiene a la siguiente.
                  </p>
                  <Link href="#reserva" className={styles.btnPrimary}>
                    Reservar cita
                  </Link>
                </div>
              </div>
            </section>

            <section id="clinica" className={styles.clinic}>
              <h2 className={styles.clinicTitle}>
                En Arequipa la piedra es blanca, ligera y paciente. Aprendimos de ella.
              </h2>
              <figure className={styles.clinicPhoto}>
                <Img photo={PHOTOS.portales} />
                <figcaption>Portales de la Plaza de Armas, levantados en piedra volcánica.</figcaption>
              </figure>
              <div className={styles.clinicText}>
                <p>
                  Sillar es una clínica de odontología restauradora y estética para adultos. Aquí se
                  atiende a una persona a la vez, en salas con luz natural y sin televisores.
                </p>
                <p>
                  Antes de proponer un tratamiento le mostramos lo que vemos en su boca, qué puede
                  esperar y qué conviene resolver primero. El plan se escribe en palabras comunes,
                  con etapas que usted puede hacer a su ritmo.
                </p>
                <p>
                  Quitamos lo menos posible y elegimos materiales que se puedan reparar. Lo que está
                  bien hecho no necesita llamar la atención.
                </p>
              </div>
            </section>

            <section id="servicios" className={styles.services}>
              <div className={styles.servicesHead}>
                <h2>Servicios</h2>
                <p>
                  Cada tratamiento se apoya en otro. Si no sabe por cuál empezar, reserve una primera
                  evaluación.
                </p>
              </div>
              <div className={styles.wall} data-wall>
                {SERVICES.map((s) => (
                  <article key={s.id} className={styles.block} data-id={s.id} data-block>
                    {s.id === "rehabilitacion" ? <Img photo={PHOTOS.ceramica} className={styles.blockImg} /> : null}
                    <div className={styles.blockBody}>
                      <h3>{s.title}</h3>
                      <p>{s.summary}</p>
                      <p className={styles.blockDetail}>{s.detail}</p>
                      <ServiceReserveLink id={s.id} title={s.title} />
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section id="especialistas" className={styles.team}>
              <figure className={styles.teamPhotos}>
                <Img photo={PHOTOS.cirujano} className={styles.teamMain} />
                <Img photo={PHOTOS.instrumental} className={styles.teamSmall} />
                <figcaption>Imágenes referenciales: no retratan a las personas nombradas.</figcaption>
              </figure>
              <div className={styles.teamList}>
                <h2>Tres especialistas que se consultan entre sí</h2>
                {SPECIALISTS.map((p) => (
                  <article key={p.name} className={styles.person}>
                    <h3>{p.name}</h3>
                    <p className={styles.role}>{p.role}</p>
                    <p>{p.bio}</p>
                  </article>
                ))}
              </div>
            </section>

            <section id="instalaciones" className={styles.places}>
              <figure className={styles.placeWide}>
                <Img photo={PHOTOS.espera} />
                <figcaption>
                  <strong>Sala de espera</strong> Una banca, luz de la mañana y ningún apuro.
                </figcaption>
              </figure>
              <div className={styles.placesHead}>
                <h2>Un lugar para bajar la voz</h2>
                <p>
                  La bóveda guarda el fresco y apaga el ruido de la calle. Las salas de tratamiento
                  están separadas, de modo que nadie escucha la consulta de otra persona.
                </p>
              </div>
              <figure className={styles.placeArch}>
                <Img photo={PHOTOS.galeria} />
                <figcaption>
                  <strong>Galería</strong> Conecta la recepción con las salas, sin escalones.
                </figcaption>
              </figure>
              <figure className={styles.placeSky}>
                <Img photo={PHOTOS.patio} />
                <figcaption>
                  <strong>Patio</strong> Para respirar un momento antes o después de su cita.
                </figcaption>
              </figure>
            </section>

            <section id="reserva" className={styles.booking}>
              <div className={styles.bookingHead}>
                <h2>Reserve su cita</h2>
                <p>
                  La primera visita es para conocerlo y revisar con calma. Si tiene radiografías
                  recientes, tráigalas.
                </p>
                <p className={styles.bookingNote}>
                  Este formulario es una demostración: puede probarlo completo y nada de lo que
                  escriba saldrá de su pantalla.
                </p>
              </div>
              <SillarBookingForm />
            </section>

            <section className={styles.voices} aria-labelledby="voces">
              <h2 id="voces">Lo que nos gustaría que dijeran</h2>
              {TESTIMONIALS.map((t) => (
                <figure key={t.author} className={styles.voice}>
                  <p className={styles.sample}>Testimonio de muestra</p>
                  <blockquote>“{t.quote}”</blockquote>
                  <figcaption>{t.author}</figcaption>
                </figure>
              ))}
            </section>

            <section id="contacto" className={styles.contact}>
              <h2>Pase por la clínica</h2>
              <dl>
                <div>
                  <dt>Dirección</dt>
                  <dd>Dirección de ejemplo, Arequipa</dd>
                </div>
                <div>
                  <dt>Teléfono</dt>
                  <dd>Teléfono de ejemplo</dd>
                </div>
                <div>
                  <dt>Correo</dt>
                  <dd>Correo de ejemplo</dd>
                </div>
                <div>
                  <dt>Atención</dt>
                  <dd>Lunes a viernes, mañana y tarde. Sábados, solo por la mañana.</dd>
                </div>
              </dl>
              <Link href="#reserva" className={styles.btnLight}>
                Reservar cita
              </Link>
            </section>
          </main>

          <footer className={styles.footer}>
            <p className={styles.footerMark}>Sillar</p>
            <nav aria-label="Pie de página">
              {NAV_LINKS.map((l) => (
                <Link key={l.href} href={l.href}>
                  {l.label}
                </Link>
              ))}
            </nav>
            <p>Clínica ficticia creada por IMPULSA AI para mostrar su trabajo de diseño web.</p>
          </footer>
        </div>
      </SillarMotion>
    </>
  );
}
