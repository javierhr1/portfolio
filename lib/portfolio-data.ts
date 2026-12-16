export const profile = {
  name: 'Javier Hernández',
  handle: 'javierh3r',
  host: 'dev',
  role: 'Full-Stack Developer',
  tagline:
    'Desarrollo de aplicaciones web y móviles, portales corporativos e integración de APIs.',
  location: 'Panamá, Panamá',
  shell: 'zsh 5.9',
  distro: 'Windows 11 / WSL',
  wm: 'Hyprland + Celestia Shell',
  uptime: 'siempre aprendiendo',
  bio: [
    'Soy Javier, desarrollador Full Stack en Panamá, con formación en Desarrollo de Software por la Universidad Tecnológica de Panamá.',
    'He trabajado en portales de reservaciones, plataformas multimarcas y aplicaciones para la gestión de flota y pedidos. Me interesa entender el proceso detrás de cada producto y traducirlo en software que sea fácil de usar y mantener.',
  ],
  languages: [
    { name: 'Español', level: 'Nativo' },
    { name: 'Inglés', level: 'Intermedio' },
  ],
}

export type ProjectImage = {
  src: string
  alt: string
  label: string
  caption: string
}

export type ProjectTerminalPreview = {
  path: string
  lines: string[]
}

export type Project = {
  id: string
  name: string
  shortName: string
  category: string
  role?: string
  description: string
  stack: string[]
  outcome: string
  highlights?: string[]
  images?: ProjectImage[]
  terminalPreview?: ProjectTerminalPreview
  challenge: string
  contributions: string[]
  context: string
}

export const projects: Project[] = [
  {
    id: 'tempo',
    name: 'Tempo',
    shortName: 'Tempo',
    category: 'diseño ui / frontend',
    role: 'Diseño UI/UX & Frontend',
    description:
      'Landing de producto para una agenda física de estudio con acabados intercambiables, tema claro/oscuro y visor de páginas impresas.',
    stack: [
      'React 19',
      'TypeScript',
      'Tailwind v4',
      'Motion',
      'Radix UI',
      'Vitest',
    ],
    outcome:
      '0.0 px de layout shift en controles dinámicos y visor físico de 5 formatos.',
    highlights: [
      'Recortes PNG RGBA alineados al píxel (Pine, Graphite y Chalk) con descontaminación anti-halo en modo oscuro.',
      'Anchos fijos con 0.0 px de desplazamiento en botones y etiquetas dinámicas, verificado en Chromium.',
      'Visor editorial de 5 dobles páginas impresas con pestañas laterales, navegación por teclado y prefers-reduced-motion.',
    ],
    images: [
      {
        src: '/projects/tempo/hero-dark-pine.png',
        alt: 'Hero de Tempo en modo oscuro con edición Pine Cloth flotante',
        label: 'Hero · Oscuro',
        caption:
          'Hero flotante en 3 columnas — edición Pine Cloth en modo oscuro (#141413).',
      },
      {
        src: '/projects/tempo/hero-light-pine.png',
        alt: 'Hero de Tempo en modo claro Morning Limestone con edición Pine Cloth',
        label: 'Hero · Claro',
        caption:
          'Sistema de tokens semánticos en tema claro Morning Limestone (#F4F3EF).',
      },
      {
        src: '/projects/tempo/hero-dark-chalk.png',
        alt: 'Hero de Tempo mostrando el acabado Raw Chalk en modo oscuro sin halo',
        label: 'Acabado · Chalk',
        caption:
          'Cambio de acabado alineado al píxel (Pine / Graphite / Chalk) con CTA fijo de 272 px.',
      },
      {
        src: '/projects/tempo/inside-weekly-dark.png',
        alt: 'Visor de páginas impresas de Tempo mostrando la vista semanal vertical',
        label: 'Visor · 5 Páginas',
        caption:
          'Navegador físico de 5 diseños impresos (Anual, Mensual, Semanal, Diario y Notas).',
      },
    ],
    challenge:
      'Diseñar y construir una landing de producto físico con dirección de arte editorial —evitando la apariencia genérica de plantilla SaaS— que demuestre criterio visual, microinteracciones fluidas y rigor técnico en móvil y escritorio.',
    contributions: [
      'Dirección visual, tokens semánticos en tema claro/oscuro y documentación del sistema de diseño (DESIGN.md).',
      'Hero flotante en 3 columnas con inclinación 3D, cambio de acabados sin salto visual y anchos bloqueados (0.0 px CLS).',
      'Visor físico de 5 dobles páginas impresas con pestañas troqueladas, cinta sincronizada y soporte de teclado.',
      'Pruebas unitarias con Vitest, validación responsive en 5 anchos (375–1920 px) y accesibilidad WCAG 2.2 AA.',
    ],
    context:
      'Proyecto personal de portafolio frontend enfocado en dirección de arte, detalle de UI y calidad de implementación. Presentado con capturas reales del producto final.',
  },
  {
    id: 'versal',
    name: 'Versal',
    shortName: 'Versal',
    category: 'full-stack / editorial',
    role: 'Full-Stack & Diseño UI',
    description:
      'Plataforma para publicar historias y capítulos, guardar favoritos y apoyar a autores con donaciones.',
    stack: [
      'Next.js 16',
      'Fastify',
      'Prisma',
      'PostgreSQL',
      'Stripe',
      'Tiptap',
    ],
    outcome: 'Publicación y apoyo a autores con Stripe.',
    highlights: [
      'Monorepo pnpm con Next.js 16, TanStack Query y API en Fastify sobre PostgreSQL (Supabase) con Prisma.',
      'Estudio de autor con editor enriquecido Tiptap, publicación por capítulos y gestión de manuscritos.',
      'Lector personalizable con progreso por capítulo, biblioteca, marcadores y apoyo a autores con Stripe.',
    ],
    images: [
      {
        src: '/projects/versal/story-detail.png',
        alt: 'Ficha de obra La memoria del faro en Versal con portada, sinopsis y lista de capítulos',
        label: 'Ficha de obra',
        caption:
          'Ficha de historia publicada con sinopsis, capítulos, biblioteca y favoritos.',
      },
      {
        src: '/projects/versal/chapter-reader.png',
        alt: 'Lector de capítulos de Versal en modo oscuro con ajustes de tamaño tipográfico y navegación lateral',
        label: 'Lector',
        caption:
          'Interfaz de lectura inmersiva con controles tipográficos, modo suave y marcadores.',
      },
      {
        src: '/projects/versal/author-studio.png',
        alt: 'Estudio de autor en Versal mostrando manuscritos publicados y acción para crear nueva historia',
        label: 'Estudio',
        caption:
          'Escritorio privado de autor para crear, ordenar y publicar manuscritos.',
      },
      {
        src: '/projects/versal/library.png',
        alt: 'Biblioteca personal en Versal con pestañas En lectura, Guardadas y Favoritas y barra de progreso',
        label: 'Biblioteca',
        caption:
          'Biblioteca con progreso de lectura persistente, filtros y notas privadas.',
      },
    ],
    challenge:
      'Reunir la publicación de historias y capítulos con favoritos y donaciones dentro de una plataforma de lectura.',
    contributions: [
      'Desarrollo de la gestión de historias, capítulos, usuarios y favoritos.',
      'Integración de Stripe para comprar monedas virtuales destinadas a donaciones.',
      'Separación de modelos, servicios, controladores y esquemas, con Docker para facilitar la portabilidad.',
    ],
    context:
      'Proyecto personal de desarrollo Full Stack. El caso describe las funcionalidades implementadas; no se dispone aquí de una demo pública.',
  },
  {
    id: 'inventarios',
    name: 'Gestión de inventarios',
    shortName: 'Inventario',
    category: 'Proyecto personal',
    description:
      'Backend completo para gestión de inventarios con APIs REST, persistencia JPA y arquitectura en capas.',
    stack: ['Java', 'Spring Boot', 'JPA', 'MySQL', 'REST API', 'Tailwind CSS'],
    outcome: 'Productos, stock y pedidos conectados.',
    terminalPreview: {
      path: '~/inventarios/layers.log',
      lines: [
        'api    → Spring Boot REST controllers',
        'domain → Service layer + JPA entities',
        'db     → MySQL relational stock & orders',
      ],
    },
    challenge:
      'Organizar productos, niveles de stock y pedidos con un backend que separe la lógica de negocio del acceso a datos.',
    contributions: [
      'Diseño de APIs REST con Spring Boot para operaciones CRUD.',
      'Modelado de entidades y repositorios con JPA y MySQL.',
      'Organización en capas de controlador, servicio y repositorio para separar responsabilidades.',
    ],
    context:
      'Proyecto personal centrado en backend y persistencia. El caso presenta su estructura técnica; no se dispone aquí de una demo pública.',
  },
]

// Agrupación de tecnologías; no representa niveles ni frecuencia de uso.
export type SkillGroup = {
  category: string
  items: { name: string; core?: boolean }[]
}

export const skills: SkillGroup[] = [
  {
    category: 'Frontend',
    items: [
      { name: 'Vue.js / Nuxt', core: true },
      { name: 'JavaScript', core: true },
      { name: 'TypeScript', core: true },
      { name: 'React Native', core: true },
      { name: 'Next.js' },
      { name: 'Tailwind CSS' },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js', core: true },
      { name: 'Fastify', core: true },
      { name: 'Java' },
      { name: 'Kotlin' },
      { name: 'REST APIs', core: true },
    ],
  },
  {
    category: 'Bases de Datos',
    items: [
      { name: 'MySQL', core: true },
      { name: 'PostgreSQL' },
      { name: 'SQL Server' },
      { name: 'MongoDB' },
      { name: 'Supabase', core: true },
    ],
  },
  {
    category: 'Herramientas',
    items: [
      { name: 'Git', core: true },
      { name: 'Docker', core: true },
      { name: 'Stripe' },
      { name: 'Figma' },
      { name: 'CI/CD', core: true },
    ],
  },
]

export type Job = {
  role: string
  company: string
  period: string
  location: string
  points: string[]
  stack: string[]
}

export const experience: Job[] = [
  {
    role: 'Programador',
    company: 'Servicios Turísticos Panameños',
    period: 'Ene 2026 — Actualidad',
    location: 'Panamá',
    stack: [
      'Vue.js',
      'Nuxt',
      'TypeScript',
      'React Native',
      'Redux',
      'Node.js',
      'Strapi',
    ],
    points: [
      'Desarrollé de forma independiente un portal de reservas de vehículos con panel administrativo, autenticación JWT y permisos por empresa.',
      'Construí una plataforma multimarcas en Vue.js y Nuxt con componentes dinámicos y configuración por marca para evitar duplicar el desarrollo.',
      'Desarrollé una app interna en React Native y Redux para registrar movimientos y daños de vehículos, sustituyendo procesos manuales de gestión de flota.',
    ],
  },
  {
    role: 'Pasante de Desarrollo',
    company: 'The Factory HKA Corp.',
    period: 'May 2025 — Oct 2025',
    location: 'Panamá',
    stack: ['Kotlin', 'Java', 'Hilt', 'Coroutines', 'MVVM', 'TCP'],
    points: [
      'Desarrollo de una aplicación Android para gestión de pedidos con Kotlin.',
      'Desarrollo de un middleware en Java utilizando un servidor TCP modular para intercambio de mensajes JSON.',
      'Implementación de arquitectura MVVM con Hilt, Coroutines y SharedFlow para manejo robusto de sesiones y lógica desacoplada.',
    ],
  },
]

export type Education = {
  degree: string
  institution: string
  period: string
  details?: string[]
}

export const education: Education[] = [
  {
    degree: 'Licenciatura en Desarrollo de Software',
    institution: 'Universidad Tecnológica de Panamá',
    period: '2022 — 2025',
  },
  {
    degree: 'Bachiller en Tecnología Informática',
    institution: 'I.P.T. Jeptha B. Duncan',
    period: '2019 — 2021',
  },
]

export type Certification = {
  name: string
  status?: 'completed' | 'in-progress'
}

export const certifications: Certification[] = [
  { name: 'AWS Academy Cloud Architecting', status: 'in-progress' },
  { name: 'AWS Cloud Foundations', status: 'completed' },
  { name: 'Scrum Fundamentals Certified (SFC)', status: 'completed' },
]

export type Contact = {
  label: string
  value: string
  href: string
  command: string
}

export const contacts: Contact[] = [
  {
    label: 'Email',
    value: 'javierh3r@gmail.com',
    href: 'mailto:javierh3r@gmail.com',
    command: 'mail',
  },
  {
    label: 'GitHub',
    value: 'github.com/klowsx',
    href: 'https://github.com/klowsx',
    command: 'git',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/javierhr1',
    href: 'https://linkedin.com/in/javierhr1',
    command: 'linkedin',
  },
]
