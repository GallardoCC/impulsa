import { asset } from "@/lib/asset";

export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const photo = (file: string, width: number, height: number, alt: string): Photo => ({
  src: asset(`/conceptos/sillar/${file}`),
  alt,
  width,
  height,
});

export const NAV_LINKS = [
  { href: "#clinica", label: "La clínica" },
  { href: "#servicios", label: "Servicios" },
  { href: "#especialistas", label: "Especialistas" },
  { href: "#instalaciones", label: "Instalaciones" },
  { href: "#contacto", label: "Contacto" },
] as const;

export const PHOTOS = {
  hero: photo("hero-sala.webp", 2000, 1224, "Sillón dental blanco al centro de una galería de arcos blancos, con luz de mañana entrando por la izquierda"),
  heroMobile: photo("hero-sala-movil.webp", 1100, 1900, ""),
  portales: photo("arequipa-portales.webp", 1800, 1201, "Portales de piedra de la Plaza de Armas de Arequipa, con una torre de la catedral al fondo"),
  ceramica: photo("detalle-manos.webp", 1700, 957, "Manos con guantes trabajando una pieza dental sobre una mesa blanca"),
  cirujano: photo("equipo-trabajo.webp", 1200, 1700, "Profesional con gorro, mascarilla y bata blanca, concentrado durante un tratamiento"),
  instrumental: photo("equipo-instrumental.webp", 1600, 1200, "Mano enguantada tomando un instrumento de una bandeja clara"),
  espera: photo("instalacion-espera.webp", 1680, 1120, "Sala de espera abovedada en piedra blanca, con una banca de piedra rosada y una rama de olivo"),
  galeria: photo("instalacion-galeria.webp", 1350, 1800, "Galería curva de piedra clara, con bóveda y una hilera de arcos abiertos a la luz"),
  patio: photo("instalacion-patio.webp", 1800, 1350, "Arcos blancos vistos desde abajo contra el cielo azul"),
};

export interface Service {
  id: string;
  title: string;
  summary: string;
  detail: string;
}

export const SERVICES: Service[] = [
  {
    id: "rehabilitacion",
    title: "Rehabilitación oral",
    summary:
      "Para dientes gastados, rotos o ausentes. Estudiamos su mordida completa y reconstruimos por etapas, de modo que cada pieza nueva trabaje en equilibrio con las demás.",
    detail: "Coronas, incrustaciones y puentes de cerámica",
  },
  {
    id: "estetica",
    title: "Estética conservadora",
    summary: "Cambios de forma y color que respetan su esmalte y siguen pareciendo sus dientes.",
    detail: "Carillas, resinas y aclaramiento supervisado",
  },
  {
    id: "implantes",
    title: "Implantes",
    summary: "Planificamos la posición en tres dimensiones antes de la cirugía y le mostramos el plan.",
    detail: "Implante unitario, varios implantes e injerto de hueso",
  },
  {
    id: "endodoncia",
    title: "Endodoncia",
    summary: "Tratamos el conducto con magnificación para conservar su diente siempre que sea posible.",
    detail: "Tratamientos y retratamientos",
  },
  {
    id: "encias",
    title: "Encías",
    summary: "Son el cimiento. Sin una encía sana, ninguna restauración dura.",
    detail: "Limpieza profunda y mantenimiento",
  },
  {
    id: "ortodoncia",
    title: "Ortodoncia para adultos",
    summary:
      "Alineadores transparentes para ordenar la mordida sin que el tratamiento se note en su trabajo. También preparan el espacio antes de un implante o una corona.",
    detail: "Alineadores y retención",
  },
  {
    id: "evaluacion",
    title: "Primera evaluación",
    summary:
      "Conversamos, revisamos dientes, encías y articulación, y usted se lleva un plan por escrito con prioridades y alternativas. No tiene que decidir ese día.",
    detail: "Examen clínico, fotografías y radiografías si hacen falta",
  },
];

export const SPECIALISTS = [
  {
    name: "Valeria Quispe Condori",
    role: "Rehabilitación oral",
    bio: "Coordina los tratamientos largos. Dibuja cada etapa con el paciente antes de tocar un diente y cuida que la mordida quede cómoda, no solo bonita.",
  },
  {
    name: "Martín Paredes Llosa",
    role: "Implantes y encías",
    bio: "Planifica las cirugías y hace él mismo los controles. Prefiere explicar dos veces a operar con dudas.",
  },
  {
    name: "Lucía Huamán Salcedo",
    role: "Endodoncia y estética",
    bio: "Trabaja con magnificación y paciencia. Busca conservar todo el diente propio que se pueda y que la resina no se distinga a simple vista.",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "Llegué pensando que me iban a cambiar toda la boca. Salí con un plan de tres etapas y empezamos por lo único que era urgente.",
    author: "Paciente de rehabilitación oral",
  },
  {
    quote: "Nadie me apuró. Me mostraron la radiografía, me explicaron y recién ahí decidí.",
    author: "Paciente de endodoncia",
  },
  {
    quote: "Mi hermana tardó una semana en darse cuenta. Eso era justo lo que yo quería.",
    author: "Paciente de estética conservadora",
  },
] as const;

export const TIME_SLOTS = ["09:00", "10:30", "12:00", "15:00", "16:30", "18:00"] as const;
/** Los sábados solo se atiende por la mañana. */
export const SATURDAY_SLOTS: readonly string[] = ["09:00", "10:30", "12:00"];
