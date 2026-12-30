export interface Service {
  id: string;
  name: string;
  image: string;
  alt: string;
  description: string;
  problem: string;
  benefits: string[];
  uses: string[];
}

export const services: Service[] = [
  {
    id: "web",
    name: "Desarrollo web",
    image: "/img/servicio-web.webp",
    alt: "Láminas de metal y vidrio ahumado superpuestas como capas de una página",
    description:
      "Diseñamos y programamos páginas que explican su negocio con claridad y llevan al visitante a escribirle, reservar o comprar.",
    problem: "Su cliente lo busca, no encuentra información confiable y termina escribiéndole a otro.",
    benefits: ["Se ve bien en cualquier celular", "Dominio y accesos a su nombre", "Contacto directo por WhatsApp"],
    uses: ["Web corporativa", "Página de campaña", "Catálogo", "Tienda virtual"],
  },
  {
    id: "sistemas",
    name: "Sistemas empresariales",
    image: "/img/servicio-sistemas.webp",
    alt: "Bloque de módulos metálicos con una pieza deslizándose hacia fuera",
    description:
      "Reunimos en un solo lugar lo que hoy vive en cuadernos, chats y hojas de cálculo: citas, clientes, pedidos o inventario.",
    problem: "La información está repartida y nadie sabe con certeza qué falta, qué se vendió o quién quedó pendiente.",
    benefits: ["Cada persona ve lo que le corresponde", "Reportes sin armar hojas a mano", "Se construye por etapas"],
    uses: ["Reservas y agenda", "Control de clientes", "Inventario", "Paneles de gestión"],
  },
  {
    id: "bots",
    name: "Bots y automatizaciones",
    image: "/img/servicio-bots.webp",
    alt: "Tren de engranajes metálicos encajados entre sí",
    description:
      "Conectamos sus herramientas para que las tareas repetidas avancen solas: respuestas frecuentes, avisos, registros y recordatorios.",
    problem: "Su equipo escribe lo mismo decenas de veces al día y copia datos de un sitio a otro.",
    benefits: ["Respuestas fuera de horario", "Menos copiar y pegar", "Pase a una persona cuando hace falta"],
    uses: ["Preguntas frecuentes", "Recordatorios de cita", "Avisos internos", "Registro de pedidos"],
  },
  {
    id: "agentes",
    name: "Agentes de inteligencia artificial",
    image: "/img/servicio-agentes.webp",
    alt: "Esfera de vidrio oscuro con una luz interior y anillos metálicos en órbita",
    description:
      "Asistentes que entienden cómo escribe su cliente, responden con información que usted aprobó y saben cuándo derivar a una persona.",
    problem: "Un menú de opciones se queda corto cuando cada cliente pregunta de una forma distinta.",
    benefits: ["Conversación natural en español", "Límites definidos por usted", "Registro de lo que se conversó"],
    uses: ["Atención al cliente", "Orientación de compra", "Agenda asistida", "Consulta de documentos"],
  },
  {
    id: "medida",
    name: "Soluciones digitales a medida",
    image: "/img/servicio-medida.webp",
    alt: "Pieza triangular de metal a punto de entrar en su hueco exacto",
    description:
      "Cuando ningún programa listo encaja con su forma de trabajar, diseñamos la pieza que falta o conectamos las que ya tiene.",
    problem: "Paga por varias herramientas y aun así una parte del trabajo se sigue haciendo a mano.",
    benefits: ["Partimos de lo que ya usa", "Alcance y precio por escrito", "Si basta un programa existente, se lo decimos"],
    uses: ["Integraciones", "Aplicaciones internas", "Paneles de datos", "Prototipos"],
  },
];

export const steps = [
  { name: "Identificación de necesidades", text: "Conversamos sobre cómo trabaja hoy y qué le está costando tiempo o clientes." },
  { name: "Planificación", text: "Usted recibe por escrito el alcance, el precio y el plazo. Nada empieza sin su aprobación." },
  { name: "Diseño y arquitectura", text: "Definimos pantallas, textos y cómo se conecta cada parte antes de programar." },
  { name: "Desarrollo", text: "Construimos por partes y le mostramos avances para corregir a tiempo." },
  { name: "Pruebas y optimización", text: "Revisamos en celular y computadora, buscamos fallas y ajustamos la velocidad." },
  { name: "Entrega", text: "Le damos los accesos, una guía de uso y 30 días de garantía sobre lo acordado." },
];
