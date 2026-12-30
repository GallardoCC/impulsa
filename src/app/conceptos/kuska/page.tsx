import Link from "next/link";
import { ConceptRibbon } from "@/components/ConceptRibbon";
import { asset } from "@/lib/asset";
import { SmoothScroll } from "@/lib/motion";
import { BookLink } from "./BookLink";
import { NAV_LINKS, SERVICES, TEAM, TESTIMONIALS, VISIT } from "./data";
import { KuskaBooking } from "./KuskaBooking";
import { VisitProvider } from "./KuskaContext";
import { KuskaHeader } from "./KuskaHeader";
import { Doormat, Face, Paw, SampleMap } from "./KuskaIcons";
import { KuskaPicker } from "./KuskaPicker";
import { KuskaTrail } from "./KuskaTrail";
import styles from "./kuska.module.css";

const IMG = "/conceptos/kuska";

const SPACES = [
  {
    src: `${IMG}/espacio-espera.webp`,
    width: 1600,
    height: 1066,
    alt: "Cachorro echado en el piso junto a un taburete amarillo mientras una mano le acerca algo al hocico.",
    title: "Sala de espera",
    text: "Piso despejado para echarse y asientos bajos para acompañar.",
  },
  {
    src: `${IMG}/espacio-grooming.webp`,
    width: 1600,
    height: 1066,
    alt: "Perro pomerania con una toalla rosada en la cabeza mientras lo cepillan.",
    title: "Grooming",
    text: "Toalla incluida. La cara de ofendido también.",
  },
  {
    src: `${IMG}/espacio-cirugia.webp`,
    width: 1600,
    height: 1023,
    alt: "Quirófano blanco y ordenado con una lámpara de techo sobre la mesa.",
    title: "Quirófano",
    text: "Se lo mostramos antes de la operación, para que sepa dónde estará.",
  },
  {
    src: `${IMG}/espacio-laboratorio.webp`,
    width: 1600,
    height: 1240,
    alt: "Mano con guante blanco ajustando un microscopio.",
    title: "Laboratorio",
    text: "Si hay algo interesante en la muestra, lo invitamos a mirar.",
  },
];

const TEAM_PHOTOS = [
  {
    src: `${IMG}/equipo-consulta.webp`,
    width: 1275,
    height: 1700,
    alt: "Manos que sostienen a un chihuahua de pie sobre la camilla del consultorio.",
  },
  {
    src: `${IMG}/equipo-dental.webp`,
    width: 1417,
    height: 1700,
    alt: "Manos con guantes revisando los dientes de un perro salchicha negro, de pie sobre la camilla.",
  },
  {
    src: `${IMG}/equipo-gatos.webp`,
    width: 1417,
    height: 1700,
    alt: "Manos con guantes revisando el cuello de un gato blanco que cierra los ojos.",
  },
];

export default function KuskaPage() {
  return (
    <VisitProvider>
      <SmoothScroll />
      <ConceptRibbon background="#0D3B44" color="#FFFFFF" />
      <a href="#contenido" className={styles.skip}>
        Saltar al contenido
      </a>
      <KuskaHeader />

      <main id="contenido" className={styles.main}>
        <KuskaTrail />

        <section id="inicio" className={`${styles.section} ${styles.hero}`} data-tramo="portada">
          <div className={styles.heroText}>
            <h1 className={styles.h1}>
              Pasen <br />
              juntos.
            </h1>
            <p className={styles.heroLead}>
              En esta clínica veterinaria usted no se queda en la sala de espera. Entra al consultorio,
              sostiene la pata y escucha todo de primera mano.
            </p>
            <div className={styles.actions}>
              <Link href="#reserva" className={styles.button}>
                Reservar cita
              </Link>
              <Link href="#quien-viene" className={styles.textLink}>
                Cuéntenos quién viene
              </Link>
            </div>
          </div>
          <div className={styles.heroDog}>
            <img
              src={asset(`${IMG}/perro-hero.webp`)}
              alt="Perro blanco y negro sentado, con la cabeza ladeada y el hocico entreabierto, como a punto de preguntar algo."
              width={749}
              height={1700}
              fetchPriority="high"
            />
          </div>
        </section>

        <section
          id="nosotros"
          className={`${styles.section} ${styles.about}`}
          data-tramo="nosotros"
          aria-labelledby="nosotros-titulo"
        >
          <div className={styles.aboutHead}>
            <h2 id="nosotros-titulo" className={styles.h2}>
              Kuska quiere decir “juntos” en quechua
            </h2>
            <p>
              Lo elegimos de nombre y también de regla. Una mascota se asusta menos cuando reconoce una
              voz, y usted decide mejor cuando ve lo mismo que nosotros. Así es una visita:
            </p>
          </div>
          <ol className={styles.visit}>
            {VISIT.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <KuskaPicker />

        <section
          id="servicios"
          className={`${styles.section} ${styles.services}`}
          data-tramo="servicios"
          aria-labelledby="servicios-titulo"
        >
          <h2 id="servicios-titulo" className={styles.h2}>
            Lo que hacemos, de la nariz a la cola
          </h2>
          <ul className={styles.serviceList}>
            {SERVICES.map((s) => (
              <li key={s.id}>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
                <BookLink service={s.id} className={styles.serviceLink}>
                  {s.book}
                </BookLink>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="urgencias"
          className={`${styles.section} ${styles.urgent}`}
          data-tramo="urgencias"
          aria-labelledby="urgencias-titulo"
        >
          <div className={styles.urgentText}>
            <h2 id="urgencias-titulo" className={styles.h2}>
              Si es una urgencia, no espere una cita
            </h2>
            <p>
              Vaya ahora mismo a la veterinaria abierta más cercana, o llámela mientras va en camino para que
              lo esperen. Kuska atiende con cita y no cubre emergencias a toda hora.
            </p>
            <p>
              <strong>No lo deje para mañana si</strong> le cuesta respirar, sangra y no para, convulsiona,
              comió algo tóxico, no puede orinar o es un conejo que dejó de comer.
            </p>
          </div>
          <img
            className={styles.urgentCat}
            src={asset(`${IMG}/gato-bostezo.webp`)}
            alt="Gato atigrado con la boca abierta de par en par, en pleno bostezo."
            width={905}
            height={874}
            loading="lazy"
          />
        </section>

        <section
          id="espacios"
          className={`${styles.section} ${styles.spaces}`}
          data-tramo="espacios"
          aria-labelledby="espacios-titulo"
        >
          <h2 id="espacios-titulo" className={styles.h2}>
            Conozca la casa antes de venir
          </h2>
          <div className={styles.gallery}>
            {SPACES.map((s) => (
              <figure key={s.title}>
                <img src={asset(s.src)} alt={s.alt} width={s.width} height={s.height} loading="lazy" />
                <figcaption>
                  <strong>{s.title}</strong> {s.text}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section
          id="equipo"
          className={`${styles.section} ${styles.team}`}
          data-tramo="equipo"
          aria-labelledby="equipo-titulo"
        >
          <div className={styles.teamHead}>
            <h2 id="equipo-titulo" className={styles.h2}>
              Las manos que lo van a atender
            </h2>
            <p className={styles.reference}>
              Imágenes referenciales. Los nombres son ficticios y no corresponden a las personas de las fotos.
            </p>
          </div>
          <ul className={styles.teamList}>
            {TEAM.map((person, i) => (
              <li key={person.name}>
                <img {...TEAM_PHOTOS[i]} src={asset(TEAM_PHOTOS[i].src)} alt={TEAM_PHOTOS[i].alt} loading="lazy" />
                <h3>{person.name}</h3>
                <p className={styles.role}>{person.role}</p>
                <p>{person.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="testimonios"
          className={`${styles.section} ${styles.voices}`}
          data-tramo="testimonios"
          aria-labelledby="testimonios-titulo"
        >
          <h2 id="testimonios-titulo" className={styles.h2}>
            Lo cuentan ellos, porque sus mascotas no quisieron declarar
          </h2>
          <div className={styles.voiceList}>
            {TESTIMONIALS.map((t) => (
              <figure key={t.author}>
                <blockquote>
                  <p>{t.quote}</p>
                </blockquote>
                <figcaption>
                  <Face species={t.species} className={styles.voiceFace} />
                  <span>
                    <strong>{t.author}</strong>
                    <span className={styles.sample}>Testimonio de muestra</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section
          id="reserva"
          className={`${styles.section} ${styles.booking}`}
          data-tramo="reserva"
          aria-labelledby="reserva-titulo"
        >
          <div className={styles.bookingText}>
            <div data-huella-fin="" className={styles.mat}>
              <Doormat />
            </div>
            <h2 id="reserva-titulo" className={styles.h2}>
              Ya llegaron. Elijan su hora
            </h2>
            <p>
              Reserve para los dos: díganos cómo se llama su mascota y cuándo les queda bien. Si a última hora
              se esconde debajo de la cama, lo entendemos.
            </p>
          </div>
          <KuskaBooking />
          <img
            className={styles.bookingCat}
            src={asset(`${IMG}/gato-mancha.webp`)}
            alt="Gato blanco con manchas negras que mira fijamente, con aire de estar esperando respuesta."
            width={1018}
            height={1046}
            loading="lazy"
          />
        </section>
      </main>

      <footer id="contacto" className={`${styles.section} ${styles.footer}`}>
        <div className={styles.contact}>
          <div>
            <h2 className={styles.h2}>Nos vemos en la puerta</h2>
            <dl className={styles.contactList}>
              <div>
                <dt>Dirección</dt>
                <dd>Dirección de ejemplo, Lima</dd>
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
                <dt>Atención con cita</dt>
                <dd>Lunes a sábado, horario de ejemplo</dd>
              </div>
            </dl>
          </div>
          <SampleMap className={styles.map} />
        </div>
        <div className={styles.footEnd}>
          <Link href="#inicio" className={styles.brand}>
            <Paw className={styles.brandMark} />
            <span translate="no">kuska</span>
          </Link>
          <nav aria-label="Pie de página">
            <ul>
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <p>Clínica ficticia creada como muestra de diseño.</p>
        </div>
      </footer>
    </VisitProvider>
  );
}
