export type SpeciesId = "perro" | "gato" | "conejo";

export type ServiceId =
  | "consulta"
  | "vacunas"
  | "cirugia"
  | "dental"
  | "laboratorio"
  | "grooming";

export const NAV_LINKS = [
  { href: "#nosotros", label: "Nosotros" },
  { href: "#quien-viene", label: "¿Quién viene?" },
  { href: "#servicios", label: "Servicios" },
  { href: "#espacios", label: "Espacios" },
  { href: "#equipo", label: "Equipo" },
  { href: "#contacto", label: "Contacto" },
] as const;

/** Lo que pasa en una visita, en orden. */
export const VISIT = [
  {
    title: "Llegan",
    text: "Espere donde su mascota esté más tranquila. Perros por un lado; gatos y conejos por el otro, en alto y sin ladridos.",
  },
  {
    title: "Entran los dos",
    text: "Usted pasa al consultorio y se queda. Nadie se lleva a su mascota “un ratito” por una puerta que no conoce.",
  },
  {
    title: "Conversamos",
    text: "Le contamos qué vimos, qué conviene hacer y qué puede esperar. Si algo no se entiende, lo volvemos a explicar.",
  },
  {
    title: "Vuelven a casa",
    text: "Se van con las indicaciones por escrito, para que en casa todos den la misma pastilla a la misma hora.",
  },
] as const;

export interface SpeciesInfo {
  id: SpeciesId;
  label: string;
  headline: string;
  intro: string;
  image: string;
  imageAlt: string;
  width: number;
  height: number;
  service: ServiceId;
  reason: string;
  tips: string[];
}

export const SPECIES: SpeciesInfo[] = [
  {
    id: "perro",
    label: "Perro",
    headline: "Ya sabe que no van al parque.",
    intro:
      "Por eso empezamos en el suelo, dejándolo olfatear. La balanza y la mesa vienen después, cuando él decide que no somos tan malos.",
    image: "/conceptos/kuska/perro-retrato.webp",
    imageAlt: "Perro blanco con manchas negras y cobrizas que mira de frente, muy atento.",
    width: 804,
    height: 823,
    service: "consulta",
    reason:
      "Peso, oídos, piel, corazón y articulaciones en una sola visita. Es el mejor punto de partida si no viene hace tiempo.",
    tips: [
      "Tráigalo con correa corta, aunque sea un santo.",
      "Salgan a caminar antes: llega más relajado y con la vejiga vacía.",
      "Meta en el bolsillo su premio favorito. Se lo va a ganar.",
    ],
  },
  {
    id: "gato",
    label: "Gato",
    headline: "Viene, pero que conste que no quería.",
    intro:
      "Trabajamos sin apuro y con poco ruido. Si prefiere quedarse en la base de su transportador, lo revisamos ahí mismo.",
    image: "/conceptos/kuska/gato-retrato.webp",
    imageAlt: "Gato naranja y blanco sentado, con la mirada puesta en algo fuera de la foto.",
    width: 1162,
    height: 1013,
    service: "vacunas",
    reason:
      "También las necesita si no sale de casa. Revisamos su cartilla y aplicamos solo las que le tocan.",
    tips: [
      "Deje el transportador abierto en la sala desde el día anterior.",
      "Cúbralo con una toalla que huela a casa durante el viaje.",
      "Anote si cambió algo en su arenero o en su apetito.",
    ],
  },
  {
    id: "conejo",
    label: "Conejo",
    headline: "Orejas grandes, paciencia corta.",
    intro:
      "Lo atendemos lejos de los perros, sobre una superficie que no resbala y con las manos siempre a su altura.",
    image: "/conceptos/kuska/conejo-retrato.webp",
    imageAlt: "Conejo color canela de perfil, con las orejas en alto y los bigotes largos.",
    width: 1498,
    height: 1538,
    service: "dental",
    reason:
      "Sus dientes crecen toda la vida. Si se desgastan mal, deja de comer, y en un conejo eso no puede esperar.",
    tips: [
      "No lo traiga en ayunas: su digestión no debe detenerse.",
      "Ponga heno en el transportador para el camino.",
      "Coloque una toalla en la base para que no resbale.",
    ],
  },
];

export const SERVICES: { id: ServiceId; name: string; book: string; text: string }[] = [
  {
    id: "consulta",
    name: "Consulta",
    book: "Reservar consulta",
    text: "Una revisión de la nariz a la cola. Primero escuchamos lo que usted notó en casa, porque nadie lo conoce mejor.",
  },
  {
    id: "vacunas",
    name: "Vacunas",
    book: "Reservar vacunas",
    text: "Un calendario según su edad, su especie y la vida que lleva. Antes de cada dosis confirmamos que esté sano.",
  },
  {
    id: "cirugia",
    name: "Cirugía",
    book: "Reservar evaluación para cirugía",
    text: "Operaciones programadas, con evaluación previa y control del dolor. Usted está ahí cuando se duerme y cuando despierta.",
  },
  {
    id: "dental",
    name: "Dental",
    book: "Reservar chequeo dental",
    text: "Limpieza, encías y piezas flojas. El mal aliento no es parte de su personalidad: casi siempre tiene arreglo.",
  },
  {
    id: "laboratorio",
    name: "Laboratorio",
    book: "Reservar laboratorio",
    text: "Análisis de sangre, orina y piel. Le explicamos los resultados en español, no en siglas.",
  },
  {
    id: "grooming",
    name: "Grooming",
    book: "Reservar grooming",
    text: "Baño, secado, corte y uñas, uno por uno y sin jaulas de espera. Sale oliendo rico y con la dignidad intacta.",
  },
];

export const TEAM = [
  {
    name: "Camila Quispe",
    role: "Consulta y medicina preventiva",
    text: "Atiende sentada en el suelo más veces que en la silla. Es quien le armará el calendario de vacunas.",
  },
  {
    name: "Rodrigo Huamán",
    role: "Cirugía y odontología",
    text: "Explica cada operación con un dibujo antes de empezar. Dibuja regular; opera muchísimo mejor.",
  },
  {
    name: "Valeria Mendoza",
    role: "Gatos y conejos",
    text: "Habla bajito y se mueve despacio. Los pacientes que odian las visitas suelen terminar en su consultorio.",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "Mi perra temblaba desde la esquina. La doctora se sentó en el piso, esperó, y al rato Canela le estaba lamiendo la oreja.",
    author: "Lucía, familia de Canela",
    species: "perro" as SpeciesId,
  },
  {
    quote: "Entré con él, le sostuve la pata y salimos juntos. Mishi solo me ignoró una tarde.",
    author: "Martín, familia de Mishi",
    species: "gato" as SpeciesId,
  },
  {
    quote: "Por fin alguien que no me dijo “es solo un conejo”.",
    author: "Andrea, familia de Pipo",
    species: "conejo" as SpeciesId,
  },
];

export const TIME_SLOTS = ["09:00", "10:00", "11:30", "15:00", "16:30", "17:30"] as const;
