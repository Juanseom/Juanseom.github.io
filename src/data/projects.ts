import type { Lang, Tx } from '../i18n';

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

/** Igual que Project, pero con los textos en los dos idiomas */
interface ProjectData {
  slug: string;
  name: string;
  label: Tx;
  line: Tx;
  summary: Tx;
  problem: { title: Tx; text: Tx };
  role: Tx;
  period: Tx;
  award?: Tx;
  accent: string;
  glow: [string, string];
  repo: string;
  hasCase: boolean;
}

const data: ProjectData[] = [
  {
    slug: 'eciexpress',
    name: 'ECIEXPRESS',
    label: { es: 'Pedidos en el campus', en: 'Campus ordering' },
    line: {
      es: 'Pedidos y pagos anticipados para las tiendas de la universidad, con retiro por QR.',
      en: 'Order and pay ahead at the university’s shops, then pick up with a QR code.',
    },
    summary: {
      es: 'Plataforma para pedir y pagar por anticipado en cafeterías, restaurantes y papelerías de la Escuela Colombiana de Ingeniería, con billetera digital, retiro por QR y chat en tiempo real con el vendedor.',
      en: 'A platform to order and pay ahead at the cafeterias, restaurants and stationery shops of the Escuela Colombiana de Ingeniería, with a digital wallet, QR pickup and real-time chat with the seller.',
    },
    problem: {
      title: {
        es: 'A mediodía, las filas del campus se comen el tiempo entre clases.',
        en: 'At noon, campus lines eat up the time between classes.',
      },
      text: {
        es: 'Cafeterías, restaurantes y papelerías se congestionan en las franjas de alta demanda. ECIEXPRESS cambia el orden: primero pides y pagas, después pasas a recoger.',
        en: 'Cafeterias, restaurants and stationery shops get crowded at peak hours. ECIEXPRESS changes the order: you order and pay first, then you just pick it up.',
      },
    },
    role: { es: 'Full stack · microservicio de pedidos', en: 'Full stack · orders microservice' },
    period: { es: 'Mayo – julio 2026', en: 'May – July 2026' },
    award: {
      es: 'Ganador de la competencia de Desarrollo de Software de la ECI',
      en: 'Winner of the ECI Software Development competition',
    },
    accent: '#FFCC4D',
    glow: ['#FFB44D', '#FF6A3D'],
    repo: 'https://github.com/ECIEXPRESSV2',
    hasCase: true,
  },
  {
    slug: 'dinno',
    name: 'DiNNo',
    label: { es: 'Reservas de mesas', en: 'Table reservations' },
    line: {
      es: 'Encuentra un restaurante con mesa libre ahora y apártala mientras llegas.',
      en: 'Find a restaurant with a free table right now and hold it while you get there.',
    },
    summary: {
      es: 'Startup para ver la ocupación de restaurantes en vivo y reservar una mesa en segundos, con check-in por QR. App móvil para comensales y panel web para restaurantes.',
      en: 'A startup that shows live restaurant occupancy and lets you book a table in seconds, with QR check-in. A mobile app for diners and a web dashboard for restaurants.',
    },
    problem: {
      title: { es: 'Llegar y no encontrar mesa.', en: 'Arriving to find no free table.' },
      text: {
        es: 'Sales a comer sin saber si habrá mesa libre, y muchas veces terminas esperando o buscando otro lugar. Los restaurantes, por su parte, no tienen cómo mostrar cuántas mesas les quedan en ese momento. DiNNo une las dos cosas: ves la disponibilidad en vivo y apartas una mesa mientras llegas.',
        en: 'You go out to eat without knowing if there will be a table, and often end up waiting or looking for another place. Restaurants, on the other hand, have no way to show how many tables they have left at that moment. DiNNo connects both: you see availability live and hold a table while you get there.',
      },
    },
    role: { es: 'App móvil e identidad visual', en: 'Mobile app and visual identity' },
    period: { es: 'Febrero – noviembre 2026', en: 'February – November 2026' },
    award: { es: '2.º lugar en la Feria de Ideas Inspiradoras', en: '2nd place at the Inspiring Ideas Fair' },
    accent: '#FF8456',
    glow: ['#F46935', '#1C6A6E'],
    repo: 'https://github.com/DiNNo-team',
    hasCase: true,
  },
  {
    slug: 'logiflow',
    name: 'LogiFlow',
    label: { es: 'Rutas de flotas', en: 'Fleet routing' },
    line: {
      es: 'Recalcula las rutas de una flota cuando cambia el tráfico en Bogotá.',
      en: 'Recalculates a fleet’s routes when traffic changes in Bogotá.',
    },
    summary: {
      es: 'Plataforma cloud-native que vuelve a optimizar las rutas de una flota cuando cambia el tráfico en Bogotá. El despachador ve el mapa en vivo y el conductor recibe la nueva ruta en su celular.',
      en: 'A cloud-native platform that re-optimizes a fleet’s routes when traffic changes in Bogotá. The dispatcher sees the map live and the driver gets the new route on their phone.',
    },
    problem: {
      title: {
        es: 'Una ruta planeada en la mañana ya no sirve a mediodía.',
        en: 'A route planned in the morning is useless by noon.',
      },
      text: {
        es: 'Un cierre vial, un accidente o un pedido nuevo cambian todo en minutos. Si el sistema de la flota no reacciona a tiempo, las entregas llegan tarde y los vehículos recorren más de lo necesario. LogiFlow detecta el evento, recalcula las rutas y se las envía a cada conductor.',
        en: 'A road closure, an accident or a new order changes everything in minutes. If the fleet system doesn’t react in time, deliveries arrive late and vehicles drive more than they need to. LogiFlow detects the event, recalculates the routes and sends them to each driver.',
      },
    },
    role: { es: 'Backend y API Gateway', en: 'Backend and API Gateway' },
    period: { es: 'Febrero – mayo 2026', en: 'February – May 2026' },
    award: {
      es: 'Proyecto ganador del curso de Arquitectura de Software',
      en: 'Winning project of the Software Architecture course',
    },
    accent: '#64D2FF',
    glow: ['#0A84FF', '#30D5C8'],
    repo: 'https://github.com/Logiflow-Gavilanes-ECI',
    hasCase: true,
  },
  {
    slug: 'securedeps',
    name: 'SecureDeps',
    label: { es: 'Seguridad en CI/CD', en: 'CI/CD security' },
    line: {
      es: 'Encuentra dependencias vulnerables y abre el pull request con el arreglo.',
      en: 'Finds vulnerable dependencies and opens the pull request with the fix.',
    },
    summary: {
      es: 'Pipeline de CI/CD que encuentra dependencias vulnerables, secretos expuestos y fallas de código, y abre automáticamente pull requests de remediación validados con pruebas.',
      en: 'A CI/CD pipeline that finds vulnerable dependencies, exposed secrets and code flaws, and automatically opens remediation pull requests validated with tests.',
    },
    problem: {
      title: { es: 'Encontrar la vulnerabilidad no basta.', en: 'Finding the vulnerability isn’t enough.' },
      text: {
        es: 'La mayor parte del software actual está hecho de dependencias de terceros. Las herramientas de análisis avisan cuando una tiene una vulnerabilidad, pero corregirla queda en manos de alguien y es un proceso manual y lento. SecureDeps cierra ese ciclo: detecta, corrige y valida.',
        en: 'Most software today is made of third-party dependencies. Scanning tools warn you when one has a vulnerability, but fixing it is left to someone, and it’s a slow, manual process. SecureDeps closes that loop: it detects, fixes and validates.',
      },
    },
    role: { es: 'Escaneo de dependencias y SBOM', en: 'Dependency scanning and SBOM' },
    period: { es: 'Marzo – mayo 2026', en: 'March – May 2026' },
    award: { es: 'Ganador del seminario de seguridad', en: 'Winner of the security seminar' },
    accent: '#5DE38A',
    glow: ['#30D158', '#0A84FF'],
    repo: 'https://github.com/Eliza-05/SecureDeps',
    hasCase: true,
  },
  {
    slug: 'analyst-in-the-middle',
    name: 'Analyst in the Middle',
    label: { es: 'Seguridad de IA', en: 'AI security' },
    line: {
      es: 'Prompt injection contra un modelo de lenguaje que analiza reportes de amenazas.',
      en: 'Prompt injection against a language model that analyzes threat reports.',
    },
    summary: {
      es: 'Investigación sobre prompt injection contra un LLM que analiza reportes de inteligencia de amenazas: se construye el analista, se mide su línea base y luego se ataca.',
      en: 'Research on prompt injection against an LLM that analyzes threat intelligence reports: we built the analyst, measured its baseline and then attacked it.',
    },
    problem: {
      title: {
        es: 'Un analista que lee lo que el atacante escribe.',
        en: 'An analyst that reads what the attacker writes.',
      },
      text: {
        es: 'Cada vez más equipos de seguridad usan modelos de lenguaje para leer reportes de amenazas y extraer los indicadores. Pero esos reportes vienen de blogs, feeds y correos que un atacante puede controlar en parte. Si esconde una instrucción dentro del texto, ¿el modelo la obedece?',
        en: 'More and more security teams use language models to read threat reports and extract the indicators. But those reports come from blogs, feeds and emails that an attacker can partly control. If they hide an instruction inside the text, does the model follow it?',
      },
    },
    role: { es: 'Analista LLM y ataques', en: 'LLM analyst and attacks' },
    period: { es: 'Octubre – noviembre 2026', en: 'October – November 2026' },
    accent: '#DA8FFF',
    glow: ['#BF5AF2', '#FF375F'],
    repo: 'https://github.com/marianamalagon11/analyst-in-the-middle',
    hasCase: true,
  },
];

const localize = (d: ProjectData, lang: Lang): Project => ({
  ...d,
  label: d.label[lang],
  line: d.line[lang],
  summary: d.summary[lang],
  problem: { title: d.problem.title[lang], text: d.problem.text[lang] },
  role: d.role[lang],
  period: d.period[lang],
  award: d.award?.[lang],
});

export const getFeatured = (lang: Lang): Project[] => data.map((d) => localize(d, lang));
export const getProject = (slug: string, lang: Lang): Project => localize(data.find((d) => d.slug === slug)!, lang);

export interface MiniProject {
  name: string;
  description: string;
  url: string;
}

const othersData: { name: Tx | string; description: Tx; url: string }[] = [
  {
    name: 'SigueTuCaso',
    description: {
      es: 'Reportas un problema de TI y sigues el caso con un código, sin cuenta.',
      en: 'Report an IT problem and track the case with a code, no account needed.',
    },
    url: 'https://github.com/plag-soporte-eci/siguetucaso',
  },
  {
    name: 'SIRHA',
    description: {
      es: 'Cambios de materia y grupo con prioridad y control de cupos.',
      en: 'Course and group changes with priorities and seat limits.',
    },
    url: 'https://github.com/ROMANOS-SIHRA/Backend_SIRHA_Romanos_2025-2',
  },
  {
    name: 'EcoTrack AI',
    description: {
      es: 'Huella de carbono de un negocio a partir de una frase, con la API de Claude.',
      en: 'A business’s carbon footprint from a single sentence, using the Claude API.',
    },
    url: 'https://github.com/Juanseom/ecotrack-vibecoding',
  },
  {
    name: 'UrbanStyle',
    description: {
      es: 'IA para una tienda de moda: rutas con A*, precios con aprendizaje por refuerzo y GANs.',
      en: 'AI for a fashion store: A* routing, reinforcement-learning pricing and GANs.',
    },
    url: 'https://github.com/Eliza-05/urbanstyle-aida/tree/develop',
  },
  {
    name: { es: 'RAG con LangChain', en: 'RAG with LangChain' },
    description: {
      es: 'Preguntas sobre documentos con Pinecone y Gemini.',
      en: 'Questions over documents with Pinecone and Gemini.',
    },
    url: 'https://github.com/Juanseom/rag-langchain-pinecone',
  },
];

export const getOthers = (lang: Lang): MiniProject[] =>
  othersData.map((o) => ({
    name: typeof o.name === 'string' ? o.name : o.name[lang],
    description: o.description[lang],
    url: o.url,
  }));
