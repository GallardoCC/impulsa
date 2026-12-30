const IMG = "/conceptos/nitida/";

export const NAV_LINKS = [
  { href: "#clinica", label: "Clínica" },
  { href: "#casos", label: "Casos" },
  { href: "#servicios", label: "Servicios" },
  { href: "#equipo", label: "Equipo" },
  { href: "#instalaciones", label: "Instalaciones" },
  { href: "#contacto", label: "Contacto" },
];

export type ServiceId = "evaluacion" | "alineadores" | "escaneo" | "blanqueamiento" | "limpieza";

export const SERVICES: { id: ServiceId; name: string; text: string }[] = [
  {
    id: "alineadores",
    name: "Alineadores transparentes",
    text: "Férulas removibles hechas a su medida. Se las quita para comer y cepillarse, y las cambia según el calendario que le indique su ortodoncista.",
  },
  {
    id: "escaneo",
    name: "Escaneo intraoral",
    text: "Una cámara pequeña recorre su boca y arma un modelo en 3D. Sin pasta ni cubetas. Lo revisamos juntos en la pantalla, en la misma cita.",
  },
  {
    id: "blanqueamiento",
    name: "Blanqueamiento supervisado",
    text: "Antes revisamos encías, esmalte y restauraciones. Si el tratamiento es adecuado para usted, ajustamos el producto y el tiempo a su sensibilidad.",
  },
  {
    id: "limpieza",
    name: "Limpieza y control",
    text: "Retiramos sarro y manchas superficiales y revisamos cómo se está cepillando. Es el paso previo a cualquier otro tratamiento.",
  },
];

export const BOOKING_SERVICES: { id: ServiceId; name: string }[] = [
  { id: "evaluacion", name: "Primera evaluación" },
  ...SERVICES.map(({ id, name }) => ({ id, name })),
];

export const TIME_SLOTS = ["09:30", "11:00", "12:30", "15:00", "16:30", "18:00"];

export type CaseId = "apinamiento" | "espacios" | "mordida" | "color";

export interface CaseItem {
  id: CaseId;
  label: string;
  title: string;
  what: string;
  how: string;
  limit: string;
  service: ServiceId;
  image: string;
  alt: string;
  diagram: string;
}

export const CASES: CaseItem[] = [
  {
    id: "apinamiento",
    label: "Apiñamiento",
    title: "Los dientes no entran en fila",
    what: "Falta espacio en el arco y algunas piezas giran o se montan sobre la vecina. El hilo pasa con dificultad y la placa se queda donde no llega el cepillo.",
    how: "Medimos en el escaneo cuánto espacio falta y vemos si se puede ganar moviendo las piezas de a pocos con alineadores.",
    limit: "Si falta mucho espacio, quizá convenga ortodoncia fija. Se lo diremos en la evaluación.",
    service: "alineadores",
    image: `${IMG}caso-apinamiento.webp`,
    alt: "Dos alineadores transparentes sobre una placa de vidrio",
    diagram: "Esquema de dientes girados y montados entre sí",
  },
  {
    id: "espacios",
    label: "Espacios",
    title: "Hay huecos entre las piezas",
    what: "A veces los dientes son pequeños para el arco. Otras, una pieza ausente o un problema de encías hace que los demás se separen.",
    how: "Primero buscamos la causa. Después comparamos opciones: juntar las piezas con alineadores, reconstruir los bordes con resina o combinar ambas.",
    limit: "Si el origen está en la encía, esa se trata antes que el espacio.",
    service: "alineadores",
    image: `${IMG}caso-espacios.webp`,
    alt: "Una persona se coloca un alineador transparente en los dientes superiores",
    diagram: "Esquema de dientes con separaciones entre ellos",
  },
  {
    id: "mordida",
    label: "Mordida",
    title: "Arriba y abajo no encajan",
    what: "Los dientes superiores tapan demasiado a los inferiores, o chocan solo en algunos puntos. Con el tiempo, esos puntos se desgastan.",
    how: "Escaneamos los dos arcos por separado y luego juntos, al morder. Así ubicamos en qué piezas se concentra el contacto.",
    limit: "Cuando el origen está en los huesos y no en los dientes, participa también otro especialista.",
    service: "escaneo",
    image: `${IMG}caso-mordida.webp`,
    alt: "Manos con guantes violetas sostienen un modelo dental de yeso",
    diagram: "Esquema de dientes superiores que cubren a los inferiores",
  },
  {
    id: "color",
    label: "Color",
    title: "El tono cambió con los años",
    what: "Café, té, tabaco y edad oscurecen el esmalte. También hay manchas que vienen de dentro del diente y se comportan distinto.",
    how: "Registramos su tono actual, tratamos primero caries o encías inflamadas y solo entonces hablamos de blanquear.",
    limit: "Las resinas y coronas no cambian de color con el blanqueamiento.",
    service: "blanqueamiento",
    image: `${IMG}caso-color.webp`,
    alt: "Primer plano de una boca bajo la luz azul de un equipo dental",
    diagram: "Esquema de dientes en distintos tonos",
  },
];

export const SPECIALISTS = [
  {
    name: "Valeria Quispe",
    role: "Ortodoncia con alineadores",
    bio: "Planifica cada movimiento en el modelo 3D y lo explica pieza por pieza antes de pedir la primera férula.",
    image: `${IMG}equipo-ortodoncia.webp`,
    alt: "Mano con guante azul sostiene un alineador transparente",
  },
  {
    name: "Mateo Huamán",
    role: "Escaneo y rehabilitación",
    bio: "Se encarga del registro digital y de reconstruir piezas gastadas o rotas conservando todo el diente posible.",
    image: `${IMG}equipo-rehabilitacion.webp`,
    alt: "Profesional con lentes, mascarilla y uniforme azul durante una atención",
  },
  {
    name: "Camila Paredes",
    role: "Encías y blanqueamiento",
    bio: "Revisa que la boca esté sana antes de blanquear y adapta el tratamiento a quienes tienen dientes sensibles.",
    image: `${IMG}equipo-encias.webp`,
    alt: "Mano con guante sostiene un espejo y otros instrumentos dentales",
  },
];

export const TESTIMONIALS = [
  {
    quote: "Vi mis dientes en la pantalla, girando, y por fin entendí por qué se me trababa el hilo siempre en el mismo sitio.",
    author: "Lucía M.",
    about: "Escaneo intraoral",
  },
  {
    quote: "Fui por alineadores y me dijeron que primero tocaba tratar la encía. Agradecí que no me vendieran nada ese día.",
    author: "Diego R.",
    about: "Primera evaluación",
  },
  {
    quote: "Me avisaron que mi corona no iba a aclarar con el resto. Lo decidí sabiendo eso.",
    author: "Andrea P.",
    about: "Blanqueamiento",
  },
];
