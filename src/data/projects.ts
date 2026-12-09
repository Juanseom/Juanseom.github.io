export interface Project {
  slug: string;
  name: string;
  kicker: string;
  tagline: string;
  summary: string;
  role: string;
  period: string;
  award?: string;
  stats: { value: string; label: string }[];
  stack: string[];
  /** Colores de la luz ambiental de la sección: [principal, secundario] */
  glow: [string, string];
  accent: string;
  repo?: string;
  /** true cuando la página del caso ya está publicada */
  hasCase: boolean;
}

export const featured: Project[] = [
  {
    slug: 'eciexpress',
    name: 'ECIEXPRESS',
    kicker: 'Pedidos anticipados en el campus',
    tagline: 'Pide antes. Recoge sin filas.',
    summary:
      'Plataforma para pedir y pagar por anticipado en cafeterías, restaurantes y papelerías de la Escuela Colombiana de Ingeniería, con billetera digital, retiro por QR y chat en tiempo real con el vendedor.',
    role: 'Desarrollador full stack · dueño del microservicio de pedidos',
    period: 'Jun – Jul 2026',
    award: 'Ganador de la competencia de Desarrollo de Software de la universidad',
    stats: [
      { value: '7', label: 'microservicios + API Gateway' },
      { value: '13', label: 'estados en el ciclo de un pedido' },
      { value: '20', label: 'decisiones de arquitectura documentadas' },
    ],
    stack: ['NestJS', 'TypeScript', 'React', 'PostgreSQL', 'Azure Service Bus', 'Azure Container Apps', 'Firebase Auth', 'WebSockets'],
    glow: ['#FFB44D', '#FF6A3D'],
    accent: '#FFCC4D',
    repo: 'https://github.com/ECIEXPRESSV2',
    hasCase: true,
  },
  {
    slug: 'dinno',
    name: 'DiNNo',
    kicker: 'Microreservas de mesas en tiempo real',
    tagline: 'Dile no a la espera.',
    summary:
      'Startup para ver la ocupación de restaurantes en vivo y reservar una mesa en segundos, con check-in por QR. App móvil para comensales y panel web para restaurantes.',
    role: 'Dueño de la app móvil y autor de la identidad visual',
    period: 'Sep – Nov 2026',
    award: '2.º lugar en la Feria de Ideas Inspiradoras',
    stats: [
      { value: '3', label: 'apps: móvil, web y backend' },
      { value: '2.421', label: 'pruebas automatizadas' },
      { value: '93 %', label: 'de cobertura' },
    ],
    stack: ['React Native', 'Expo', 'React 19', 'NestJS', 'PostgreSQL', 'Socket.IO', 'Azure'],
    glow: ['#F46935', '#1C6A6E'],
    accent: '#FF8456',
    repo: 'https://github.com/DiNNo-team',
    hasCase: false,
  },
  {
    slug: 'logiflow',
    name: 'LogiFlow',
    kicker: 'Ruteo inteligente de flotas',
    tagline: 'Rutas que se reorganizan solas en menos de 4 segundos.',
    summary:
      'Plataforma cloud-native que vuelve a optimizar las rutas de una flota cuando cambia el tráfico en Bogotá. El despachador ve el mapa en vivo y el conductor recibe la nueva ruta en su celular.',
    role: 'Core backend · autor principal del API Gateway',
    period: 'Mar – May 2026',
    award: 'Proyecto ganador del curso de Arquitectura de Software',
    stats: [
      { value: '9', label: 'microservicios' },
      { value: '2,81 s', label: 'P95 con 50 usuarios' },
      { value: '99,79 %', label: 'de disponibilidad' },
    ],
    stack: ['NestJS', 'gRPC', 'Prisma', 'PostgreSQL', 'Redis', 'Terraform', 'Azure', 'Angular + Ionic'],
    glow: ['#0A84FF', '#30D5C8'],
    accent: '#64D2FF',
    repo: 'https://github.com/Logiflow-Gavilanes-ECI',
    hasCase: false,
  },
  {
    slug: 'securedeps',
    name: 'SecureDeps',
    kicker: 'Seguridad de dependencias automatizada',
    tagline: 'Detecta la vulnerabilidad. Abre el arreglo. Solo.',
    summary:
      'Pipeline de CI/CD que encuentra dependencias vulnerables, secretos expuestos y fallas de código, y abre automáticamente pull requests de remediación validados con pruebas.',
    role: 'Escaneo de dependencias (SCA) y SBOM',
    period: 'Mar – May 2026',
    award: 'Proyecto ganador del seminario de seguridad',
    stats: [
      { value: '2–5 min', label: 'de la detección al PR validado' },
      { value: '3', label: 'ecosistemas: Python, Node y Java' },
      { value: '5', label: 'workflows de GitHub Actions' },
    ],
    stack: ['Trivy', 'CycloneDX', 'Gitleaks', 'Semgrep', 'GitHub Actions', 'Python'],
    glow: ['#30D158', '#0A84FF'],
    accent: '#5DE38A',
    repo: 'https://github.com/Eliza-05/SecureDeps',
    hasCase: false,
  },
  {
    slug: 'analyst-in-the-middle',
    name: 'Analyst in the Middle',
    kicker: 'Seguridad de IA',
    tagline: '¿Se puede hackear al analista de IA?',
    summary:
      'Investigación sobre prompt injection contra un LLM que analiza reportes de inteligencia de amenazas: se construye el analista, se mide su línea base y luego se ataca.',
    role: 'Analista LLM, línea base y fase de ataques',
    period: '2026',
    stats: [
      { value: 'LLM', label: 'analista de CTI' },
      { value: '4', label: 'fases de investigación' },
      { value: 'Prompt', label: 'injection indirecta' },
    ],
    stack: ['Python', 'LLMs', 'Threat Intelligence', 'Prompt injection'],
    glow: ['#BF5AF2', '#FF375F'],
    accent: '#DA8FFF',
    repo: 'https://github.com/marianamalagon11/analyst-in-the-middle',
    hasCase: false,
  },
];

export interface MiniProject {
  name: string;
  description: string;
  tags: string[];
  url: string;
}

export const others: MiniProject[] = [
  {
    name: 'EcoTrack',
    description: 'Registra tu huella de carbono escribiendo una frase en español: la app identifica las actividades y las convierte a kg de CO₂e.',
    tags: ['Python', 'Streamlit', 'NLP'],
    url: 'https://github.com/Juanseom/ecotrack',
  },
  {
    name: 'EcoTrack + EcoFlow',
    description: 'Plataforma de sostenibilidad con arquitectura por capas: dashboard de huella de carbono en tiempo real y gestión de proyectos de paneles solares.',
    tags: ['React 19', 'TypeScript', 'Supabase'],
    url: 'https://github.com/Juanseom/project-ia-architect',
  },
  {
    name: 'RAG con LangChain y Pinecone',
    description: 'Sistema de generación aumentada por recuperación con LangChain, Pinecone y Google Gemini.',
    tags: ['LangChain', 'Pinecone', 'Gemini'],
    url: 'https://github.com/Juanseom/rag-langchain-pinecone',
  },
  {
    name: 'Arquitectura web segura en AWS',
    description: 'Cliente y API Spring Boot sobre HTTPS, con contraseñas hasheadas y certificados TLS de Let\'s Encrypt en AWS.',
    tags: ['AWS', 'Spring Boot', 'TLS'],
    url: 'https://github.com/Juanseom/secure-webapp-architecture-aws',
  },
  {
    name: 'Framework web con IoC en Java',
    description: 'Mini framework web hecho desde cero: servidor HTTP con inversión de control basada en reflexión y anotaciones propias.',
    tags: ['Java', 'Reflection', 'IoC'],
    url: 'https://github.com/Juanseom/java-ioc-web-framework',
  },
  {
    name: 'Redes neuronales',
    description: 'Laboratorio práctico de redes neuronales en Python.',
    tags: ['Deep Learning', 'Python'],
    url: 'https://github.com/Juanseom/neural-networks-lab',
  },
];
