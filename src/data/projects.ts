export interface Project {
  slug: string;
  name: string;
  /** Etiqueta corta sobre el nombre */
  label: string;
  /** Una línea: qué es */
  line: string;
  /** Explicación más completa, para la página del proyecto */
  summary: string;
  /** El problema que resuelve */
  problem: { title: string; text: string };
  role: string;
  period: string;
  award?: string;
  /** Color de la luz y del acento del proyecto */
  accent: string;
  glow: [string, string];
  repo: string;
  hasCase: boolean;
}

export const featured: Project[] = [
  {
    slug: 'eciexpress',
    name: 'ECIEXPRESS',
    label: 'Pedidos en el campus',
    line: 'Pedidos y pagos anticipados para las tiendas de la universidad, con retiro por QR.',
    summary:
      "Plataforma para pedir y pagar por anticipado en cafeterías, restaurantes y papelerías de la Escuela Colombiana de Ingeniería, con billetera digital, retiro por QR y chat en tiempo real con el vendedor.",
    problem: {
      title: "A mediodía, las filas del campus se comen el tiempo entre clases.",
      text: "Cafeterías, restaurantes y papelerías se congestionan en las franjas de alta demanda. ECIEXPRESS cambia el orden: primero pides y pagas, después pasas a recoger.",
    },
    role: 'Full stack · microservicio de pedidos',
    period: 'Mayo – julio 2026',
    award: 'Ganador de la competencia de Desarrollo de Software de la ECI',
    accent: '#FFCC4D',
    glow: ['#FFB44D', '#FF6A3D'],
    repo: 'https://github.com/ECIEXPRESSV2',
    hasCase: true,
  },
  {
    slug: 'dinno',
    name: 'DiNNo',
    label: 'Reservas de mesas',
    line: 'Encuentra un restaurante con mesa libre ahora y apártala mientras llegas.',
    summary:
      "Startup para ver la ocupación de restaurantes en vivo y reservar una mesa en segundos, con check-in por QR. App móvil para comensales y panel web para restaurantes.",
    problem: {
      title: "Llegar y no encontrar mesa.",
      text: "Sales a comer sin saber si habrá mesa libre, y muchas veces terminas esperando o buscando otro lugar. Los restaurantes, por su parte, no tienen cómo mostrar cuántas mesas les quedan en ese momento. DiNNo une las dos cosas: ves la disponibilidad en vivo y apartas una mesa mientras llegas.",
    },
    role: 'App móvil e identidad visual',
    period: 'Febrero – noviembre 2026',
    award: '2.º lugar en la Feria de Ideas Inspiradoras',
    accent: '#FF8456',
    glow: ['#F46935', '#1C6A6E'],
    repo: 'https://github.com/DiNNo-team',
    hasCase: true,
  },
  {
    slug: 'logiflow',
    name: 'LogiFlow',
    label: 'Rutas de flotas',
    line: 'Recalcula las rutas de una flota cuando cambia el tráfico en Bogotá.',
    summary:
      "Plataforma cloud-native que vuelve a optimizar las rutas de una flota cuando cambia el tráfico en Bogotá. El despachador ve el mapa en vivo y el conductor recibe la nueva ruta en su celular.",
    problem: {
      title: "Una ruta planeada en la mañana ya no sirve a mediodía.",
      text: "Un cierre vial, un accidente o un pedido nuevo cambian todo en minutos. Si el sistema de la flota no reacciona a tiempo, las entregas llegan tarde y los vehículos recorren más de lo necesario. LogiFlow detecta el evento, recalcula las rutas y se las envía a cada conductor.",
    },
    role: 'Backend y API Gateway',
    period: 'Febrero – mayo 2026',
    award: 'Proyecto ganador del curso de Arquitectura de Software',
    accent: '#64D2FF',
    glow: ['#0A84FF', '#30D5C8'],
    repo: 'https://github.com/Logiflow-Gavilanes-ECI',
    hasCase: true,
  },
  {
    slug: 'securedeps',
    name: 'SecureDeps',
    label: 'Seguridad en CI/CD',
    line: 'Encuentra dependencias vulnerables y abre el pull request con el arreglo.',
    summary:
      "Pipeline de CI/CD que encuentra dependencias vulnerables, secretos expuestos y fallas de código, y abre automáticamente pull requests de remediación validados con pruebas.",
    problem: {
      title: "Encontrar la vulnerabilidad no basta.",
      text: "La mayor parte del software actual está hecho de dependencias de terceros. Las herramientas de análisis avisan cuando una tiene una vulnerabilidad, pero corregirla queda en manos de alguien y es un proceso manual y lento. SecureDeps cierra ese ciclo: detecta, corrige y valida.",
    },
    role: 'Escaneo de dependencias y SBOM',
    period: 'Marzo – mayo 2026',
    award: 'Ganador del seminario de seguridad',
    accent: '#5DE38A',
    glow: ['#30D158', '#0A84FF'],
    repo: 'https://github.com/Eliza-05/SecureDeps',
    hasCase: true,
  },
  {
    slug: 'analyst-in-the-middle',
    name: 'Analyst in the Middle',
    label: 'Seguridad de IA',
    line: 'Prompt injection contra un modelo de lenguaje que analiza reportes de amenazas.',
    summary:
      "Investigación sobre prompt injection contra un LLM que analiza reportes de inteligencia de amenazas: se construye el analista, se mide su línea base y luego se ataca.",
    problem: {
      title: "Un analista que lee lo que el atacante escribe.",
      text: "Cada vez más equipos de seguridad usan modelos de lenguaje para leer reportes de amenazas y extraer los indicadores. Pero esos reportes vienen de blogs, feeds y correos que un atacante puede controlar en parte. Si esconde una instrucción dentro del texto, ¿el modelo la obedece?",
    },
    role: 'Analista LLM y ataques',
    period: 'Octubre – noviembre 2026',
    accent: '#DA8FFF',
    glow: ['#BF5AF2', '#FF375F'],
    repo: 'https://github.com/marianamalagon11/analyst-in-the-middle',
    hasCase: true,
  },
];

export interface MiniProject {
  name: string;
  description: string;
  url: string;
}

export const others: MiniProject[] = [
  {
    name: 'SigueTuCaso',
    description: 'Reportas un problema de TI y sigues el caso con un código, sin cuenta.',
    url: 'https://github.com/plag-soporte-eci/siguetucaso',
  },
  {
    name: 'SIRHA',
    description: 'Cambios de materia y grupo con prioridad y control de cupos.',
    url: 'https://github.com/ROMANOS-SIHRA/Backend_SIRHA_Romanos_2025-2',
  },
  {
    name: 'EcoTrack AI',
    description: 'Huella de carbono de un negocio a partir de una frase, con la API de Claude.',
    url: 'https://github.com/Juanseom/ecotrack-vibecoding',
  },
  {
    name: 'UrbanStyle',
    description: 'IA para una tienda de moda: rutas con A*, precios con aprendizaje por refuerzo y GANs.',
    url: 'https://github.com/Eliza-05/urbanstyle-aida/tree/develop',
  },
  {
    name: 'RAG con LangChain',
    description: 'Preguntas sobre documentos con Pinecone y Gemini.',
    url: 'https://github.com/Juanseom/rag-langchain-pinecone',
  },
];
