export type Category = "Web y aplicaciones" | "Inteligencia artificial" | "Sistemas y datos";

export interface Shot {
  src: string;
  alt: string;
  w: number;
  h: number;
}

export interface Project {
  slug: string;
  title: string;
  category: Category;
  summary: string;
  goal: string;
  features: string[];
  stack: string[];
  status: string;
  shots: Shot[];
  note?: string;
}

const wide = (file: string, alt: string, h = 900): Shot => ({ src: `/proyectos/${file}.webp`, alt, w: 1600, h });
const phone = (file: string, alt: string, h = 1688): Shot => ({ src: `/proyectos/${file}.webp`, alt, w: 780, h });

const MARKET_NOTE = "Herramienta de análisis e investigación. No es asesoría financiera ni promete rentabilidad.";

export const projects: Project[] = [
  {
    slug: "terminal-jxn",
    title: "Terminal JXN",
    category: "Sistemas y datos",
    summary: "Terminal de información financiera con datos en vivo y visualizaciones propias.",
    goal: "Reunir en una sola interfaz lo que normalmente obliga a abrir decenas de pestañas, indicando siempre de dónde sale cada dato.",
    features: ["Mapa de mercado y gráficos interactivos", "Análisis de opciones y economía mundial", "Asistente de IA que responde sobre lo que hay en pantalla", "Fuente y hora visibles en cada panel"],
    stack: ["React", "TypeScript", "Python", "FastAPI", "Three.js", "DuckDB"],
    status: "En desarrollo",
    shots: [wide("jxn-mapa", "Mapa de mercado de Terminal JXN"), wide("jxn-opciones-nvda", "Superficie de volatilidad de opciones"), wide("jxn-cripto-orbita-btc", "Vista orbital de criptomonedas")],
    note: MARKET_NOTE,
  },
  {
    slug: "olimpo-club",
    title: "Olimpo Club",
    category: "Web y aplicaciones",
    summary: "Aplicación de reservas, club de fidelidad y mensajes para OLIMPO 20 Barbershop.",
    goal: "Que el cliente reserve solo, que cada barbero vea su agenda y que el dueño sepa qué pasa en sus locales.",
    features: ["Reserva en pocos pasos con horas realmente libres", "Vistas separadas para cliente, barbero y dueño", "Lista de espera, confirmación de cita y club de cuatro rangos", "Asistente para la web y WhatsApp"],
    stack: ["React", "TypeScript", "Supabase", "PostgreSQL", "Gemini"],
    status: "En preparación para un piloto",
    shots: [phone("olimpo-inicio", "Portada de Olimpo Club en el celular"), phone("olimpo-hora", "Pantalla para elegir la hora de la reserva"), phone("olimpo-club", "Club de fidelidad con cuatro rangos")],
    note: "Las capturas usan datos de demostración.",
  },
  {
    slug: "sentinel",
    title: "SENTINEL",
    category: "Sistemas y datos",
    summary: "Servicio que vigila mercados de forma continua y avisa cuando algo se sale de lo normal.",
    goal: "Detectar movimientos inusuales sin depender de que alguien esté mirando la pantalla.",
    features: ["Lectura de precios en tiempo real", "Alertas con tres niveles de gravedad", "Avisos por Telegram, celular y escritorio", "Reinicio automático y fuentes de respaldo"],
    stack: ["Python", "WebSockets", "Telegram"],
    status: "En uso interno",
    shots: [wide("sentinel", "Panel de SENTINEL con precios y alertas")],
    note: MARKET_NOTE,
  },
  {
    slug: "uxur",
    title: "Uxur",
    category: "Web y aplicaciones",
    summary: "Mercado cerrado para que estudiantes verificados compren y vendan entre ellos.",
    goal: "Dar a una comunidad universitaria un lugar con identidad verificada en vez de grupos abiertos.",
    features: ["Registro con correo institucional", "Publicaciones con fotos y buscador", "Favoritos y chat", "Versión para Android"],
    stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Capacitor"],
    status: "En desarrollo",
    shots: [phone("uxur-buscar", "Buscador de productos de Uxur"), phone("uxur-publicar", "Formulario para publicar un producto")],
  },
  {
    slug: "entrenador-ingles",
    title: "TOEFL C1 Trainer",
    category: "Inteligencia artificial",
    summary: "Entrenador personal de inglés con plan diario y corrección por IA.",
    goal: "Practicar las cuatro habilidades del examen y recibir correcciones inmediatas.",
    features: ["Plan de estudio que se ajusta a los resultados", "Lectura, escucha, escritura y habla", "Tarjetas con repetición espaciada", "Corrección con un modelo que corre en la propia computadora"],
    stack: ["React", "TypeScript", "Express", "SQLite", "Ollama"],
    status: "Completado, uso personal",
    shots: [wide("toefl", "Sesión del día en el entrenador"), wide("toefl-plan", "Plan de estudio por días"), wide("toefl-reading", "Ejercicio de lectura")],
    note: "Proyecto personal no afiliado a ETS. TOEFL es una marca de ETS y las puntuaciones son estimaciones.",
  },
  {
    slug: "quant-os",
    title: "QUANT OS",
    category: "Inteligencia artificial",
    summary: "Equipo de agentes de IA que investiga sobre un motor de cálculo verificable.",
    goal: "Aprovechar el razonamiento de la IA sin dejar que invente cifras: los números siempre vienen del motor.",
    features: ["Agentes con roles separados", "Motor de cálculo independiente", "Aprobación humana para acciones sensibles", "Panel de actividad de los agentes"],
    stack: ["LangGraph", "FastAPI", "Next.js", "Python", "Ollama"],
    status: "En desarrollo",
    shots: [wide("quantos", "Centro de control de los agentes de QUANT OS", 825)],
    note: MARKET_NOTE,
  },
  {
    slug: "contesta",
    title: "Contesta",
    category: "Inteligencia artificial",
    summary: "Agente de voz para negocios que pierden llamadas.",
    goal: "Atender el teléfono cuando nadie puede hacerlo, tomar el recado y avisar al negocio.",
    features: ["Atención por voz en español", "Toma de datos y motivo de la llamada", "Aviso al dueño del negocio"],
    stack: ["IA de voz", "Automatización"],
    status: "En diseño",
    shots: [],
    note: "Producto en etapa temprana. Todavía no está disponible para contratar.",
  },
  {
    slug: "studyshield",
    title: "StudyShield",
    category: "Web y aplicaciones",
    summary: "Prototipo para cotizar y seguir la protección de equipos de estudiantes.",
    goal: "Mostrar cómo un estudiante cotiza coberturas, elige un plan y reporta un caso desde el celular.",
    features: ["Cotizador por pasos", "Comparación de coberturas y planes", "Flujo de emergencia", "Seguimiento del caso"],
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    status: "Prototipo",
    shots: [],
  },
  {
    slug: "web-agroindustrial",
    title: "Web para empresa agroindustrial",
    category: "Web y aplicaciones",
    summary: "Propuesta de sitio corporativo con catálogo y contacto por WhatsApp.",
    goal: "Presentar los servicios y productos de una empresa de granos con una web clara y rápida.",
    features: ["Catálogo con filtros", "Formulario que prepara el mensaje de WhatsApp", "Diseño adaptable"],
    stack: ["HTML", "CSS", "JavaScript"],
    status: "Propuesta de diseño, no contratada",
    shots: [],
    note: "Se muestra sin nombre ni imágenes porque contiene la marca de un tercero.",
  },
  {
    slug: "quantflow",
    title: "QuantFlow",
    category: "Sistemas y datos",
    summary: "Plataforma web de datos de mercado con gráficos interactivos.",
    goal: "Centralizar precios, históricos e indicadores en una interfaz propia.",
    features: ["Gráfico de velas con indicadores", "API propia sobre fuentes públicas", "Módulos de estadística y simulación"],
    stack: ["React", "Vite", "FastAPI", "Python"],
    status: "Completado",
    shots: [wide("quantflow", "Gráfico de velas de QuantFlow")],
    note: MARKET_NOTE,
  },
  {
    slug: "triregimen",
    title: "TRIRÉGIMEN",
    category: "Sistemas y datos",
    summary: "Bot de investigación que cambia de estrategia según el tipo de mercado.",
    goal: "Estudiar si conviene elegir la estrategia según el momento, con una capa de riesgo que puede vetar.",
    features: ["Detector de tipo de mercado", "Control de riesgo independiente", "Explicaciones con IA local", "Operación simulada"],
    stack: ["Python", "Ollama"],
    status: "En desarrollo, con dinero simulado",
    shots: [wide("tri-animacion", "Repetición de una prueba vela a vela"), wide("tri-torneo", "Comparación de detectores"), wide("tri-motor", "Informe del motor de régimen")],
    note: MARKET_NOTE,
  },
  {
    slug: "qsde",
    title: "QSDE",
    category: "Sistemas y datos",
    summary: "Laboratorio que genera y pone a prueba mil estrategias con las mismas reglas.",
    goal: "Separar los resultados reales de la buena suerte mediante controles estadísticos.",
    features: ["Pruebas masivas con costos incluidos", "Datos reservados para el examen final", "Tablero de resultados"],
    stack: ["Python", "Estadística"],
    status: "Investigación completada",
    shots: [wide("qsde-dash", "Tablero de resultados de QSDE"), wide("qsde-qrt", "Informe de una estrategia")],
    note: MARKET_NOTE,
  },
  {
    slug: "ia-frente-a-reglas",
    title: "IA frente a reglas fijas",
    category: "Inteligencia artificial",
    summary: "Experimento que midió si un modelo de lenguaje decide mejor que unas reglas simples.",
    goal: "Comprobar la idea antes de construir un producto sobre ella.",
    features: ["Datos anonimizados para evitar trampas", "Comparación con y sin IA", "Informe visual"],
    stack: ["Claude Agent SDK", "Python"],
    status: "Investigación completada",
    shots: [wide("cc-resumen", "Resumen del experimento"), wide("cc-wf", "Comparación por periodos")],
    note: "El resultado fue negativo: la IA no superó a las reglas. " + MARKET_NOTE,
  },
  {
    slug: "quantdesk",
    title: "QuantDesk",
    category: "Sistemas y datos",
    summary: "Motor de análisis cuantitativo y banco de pruebas.",
    goal: "Comparar estrategias bajo las mismas condiciones antes de confiar en ellas.",
    features: ["Pruebas sobre varios activos", "Modelos estadísticos", "Simulación de escenarios"],
    stack: ["Python", "Pandas", "NumPy"],
    status: "Uso interno",
    shots: [],
    note: MARKET_NOTE,
  },
  {
    slug: "puente-telegram",
    title: "Puente de Telegram",
    category: "Inteligencia artificial",
    summary: "Bot que permite dirigir tareas de programación desde el celular.",
    goal: "Seguir trabajando a distancia sin abrir la computadora.",
    features: ["Conversación continua", "Envío de archivos y notas de voz", "Respuestas de vuelta al chat"],
    stack: ["Python", "Telegram API", "Claude Code"],
    status: "Uso interno",
    shots: [],
  },
  {
    slug: "homelab",
    title: "Homelab",
    category: "Sistemas y datos",
    summary: "Servidor propio para desarrollo remoto y modelos de IA locales.",
    goal: "Tener un entorno de trabajo accesible desde cualquier dispositivo y con bajo consumo.",
    features: ["Red privada entre dispositivos", "Encendido remoto", "Modelos de IA locales"],
    stack: ["Linux", "Tailscale", "Ollama"],
    status: "Uso interno",
    shots: [],
  },
];

export const featured = ["terminal-jxn", "olimpo-club", "uxur", "quant-os"];

export const concepts = [
  {
    slug: "sillar",
    name: "Sillar",
    kind: "Clínica odontológica",
    text: "Odontología restauradora presentada como arquitectura: piedra blanca, arcos y calma. El arco de la portada se abre al bajar.",
    bg: "#ECEDEB",
    ink: "#1D2225",
  },
  {
    slug: "nitida",
    name: "Nítida",
    kind: "Clínica odontológica",
    text: "Ortodoncia invisible contada con óptica y color. Una lente sigue al cursor y enfoca lo que estaba borroso.",
    bg: "#2A2BEB",
    ink: "#FFFFFF",
  },
  {
    slug: "kuska",
    name: "Kuska",
    kind: "Clínica veterinaria",
    text: "Cálida y directa. Un camino de huellas acompaña a la familia desde la primera visita hasta la reserva.",
    bg: "#FFB91A",
    ink: "#0D3B44",
  },
];
