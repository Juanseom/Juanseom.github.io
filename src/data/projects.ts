export interface Project {
  slug: string;
  name: string;
  /** Etiqueta corta sobre el nombre */
  label: string;
  /** Una línea: qué es */
  line: string;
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
    role: 'Full stack · microservicio de pedidos',
    period: '2026',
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
    role: 'App móvil e identidad visual',
    period: '2026',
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
    role: 'Backend y API Gateway',
    period: '2026',
    award: 'Proyecto ganador del curso de Arquitectura de Software',
    accent: '#64D2FF',
    glow: ['#0A84FF', '#30D5C8'],
    repo: 'https://github.com/Logiflow-Gavilanes-ECI',
    hasCase: false,
  },
  {
    slug: 'securedeps',
    name: 'SecureDeps',
    label: 'Seguridad en CI/CD',
    line: 'Encuentra dependencias vulnerables y abre el pull request con el arreglo.',
    role: 'Escaneo de dependencias y SBOM',
    period: '2026',
    award: 'Ganador del seminario de seguridad',
    accent: '#5DE38A',
    glow: ['#30D158', '#0A84FF'],
    repo: 'https://github.com/Eliza-05/SecureDeps',
    hasCase: false,
  },
  {
    slug: 'analyst-in-the-middle',
    name: 'Analyst in the Middle',
    label: 'Seguridad de IA',
    line: 'Prompt injection contra un modelo de lenguaje que analiza reportes de amenazas.',
    role: 'Analista LLM y ataques',
    period: '2026',
    accent: '#DA8FFF',
    glow: ['#BF5AF2', '#FF375F'],
    repo: 'https://github.com/marianamalagon11/analyst-in-the-middle',
    hasCase: false,
  },
];

export interface MiniProject {
  name: string;
  description: string;
  url: string;
}

export const others: MiniProject[] = [
  {
    name: 'EcoTrack',
    description: 'Huella de carbono a partir de una frase en español.',
    url: 'https://github.com/Juanseom/ecotrack',
  },
  {
    name: 'EcoTrack + EcoFlow',
    description: 'Dashboard de emisiones y gestión de proyectos solares.',
    url: 'https://github.com/Juanseom/project-ia-architect',
  },
  {
    name: 'RAG con LangChain',
    description: 'Preguntas sobre documentos con Pinecone y Gemini.',
    url: 'https://github.com/Juanseom/rag-langchain-pinecone',
  },
  {
    name: 'Web segura en AWS',
    description: 'Spring Boot, HTTPS y contraseñas hasheadas.',
    url: 'https://github.com/Juanseom/secure-webapp-architecture-aws',
  },
  {
    name: 'Framework web en Java',
    description: 'Servidor HTTP con IoC y anotaciones propias.',
    url: 'https://github.com/Juanseom/java-ioc-web-framework',
  },
  {
    name: 'Redes neuronales',
    description: 'Laboratorio en Python.',
    url: 'https://github.com/Juanseom/neural-networks-lab',
  },
];
