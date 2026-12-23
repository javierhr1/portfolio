export const profile = {
  name: 'Javier Hernández',
  role: 'Desarrollador Full-Stack',
  tagline:
    'Desarrollo de aplicaciones web y móviles, portales corporativos e integración de APIs.',
  location: 'Panamá, Panamá',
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
  // Sin `src`: la imagen es el diagrama en línea del proyecto.
  src?: string
  width?: number
  height?: number
  alt: string
  label: string
  caption: string
}

export type Project = {
  id: string
  name: string
  category: string
  description: string
  stack: string[]
  outcome: string
  cover?: string
  coverLight?: string
  diagram?: 'reservecore' | 'skyrecover'
  images: ProjectImage[]
  challenge: string
  solution: string
  result: string
  inProgress?: boolean
}

export const projects: Project[] = [
  {
    id: 'versal',
    name: 'Versal',
    category: 'Full-Stack y Diseño UI',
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
    cover: '/projects/versal/story-detail.png',
    images: [
      {
        src: '/projects/versal/story-detail.png',
        width: 1440,
        height: 900,
        alt: 'Ficha de obra La memoria del faro en Versal con portada, sinopsis y lista de capítulos',
        label: 'Ficha de obra',
        caption:
          'Ficha de historia publicada con sinopsis, capítulos, biblioteca y favoritos.',
      },
      {
        src: '/projects/versal/chapter-reader.png',
        width: 1440,
        height: 900,
        alt: 'Lector de capítulos de Versal en modo oscuro con ajustes de tamaño tipográfico y navegación lateral',
        label: 'Lector',
        caption:
          'Interfaz de lectura inmersiva con controles tipográficos, modo suave y marcadores.',
      },
      {
        src: '/projects/versal/author-studio.png',
        width: 1440,
        height: 900,
        alt: 'Estudio de autor en Versal mostrando manuscritos publicados y acción para crear nueva historia',
        label: 'Estudio',
        caption:
          'Escritorio privado de autor para crear, ordenar y publicar manuscritos.',
      },
      {
        src: '/projects/versal/library.png',
        width: 1440,
        height: 900,
        alt: 'Biblioteca personal en Versal con pestañas En lectura, Guardadas y Favoritas y barra de progreso',
        label: 'Biblioteca',
        caption:
          'Biblioteca con progreso de lectura persistente, filtros y notas privadas.',
      },
    ],
    challenge:
      '¿Cómo reunir en una plataforma la escritura por capítulos, la lectura a lo largo del tiempo y el apoyo a los autores?',
    solution:
      'Integré Tiptap en un estudio privado para que cada autor pueda editar y organizar su manuscrito antes de publicar los capítulos. Guardé el progreso por capítulo para que el lector pueda retomar la historia e integré Stripe para comprar monedas que se pueden donar a los autores.',
    result:
      'Cada obra publicada tiene una ficha con sinopsis y capítulos. Desde el lector se puede ajustar la tipografía y guardar marcadores, y la biblioteca muestra el progreso de cada obra.',
  },
  {
    id: 'quiet-move',
    name: 'QUIET MOVE',
    category: 'Frontend y 3D',
    description:
      'Exposición digital de ajedrez en 3D: seis piezas Staunton recorridas en cuatro actos.',
    stack: ['React', 'TypeScript', 'Three.js', 'OGL', 'Motion', 'Vite'],
    outcome: 'Sin backend: modelos, fuentes y scripts salen del mismo origen.',
    cover: '/projects/quiet-move/cover.webp',
    images: [
      {
        src: '/projects/quiet-move/cover.webp',
        width: 1440,
        height: 900,
        alt: 'Portada de QUIET MOVE: un caballo cromado sobre una carta de cristal y el título en letras grandes',
        label: 'Portada',
        caption:
          'Portada con la pieza tras una carta de cristal sobre un tablero.',
      },
      {
        src: '/projects/quiet-move/knight.webp',
        width: 1440,
        height: 900,
        alt: 'Retrato cromado del caballo con el rótulo KNIGHT',
        label: 'Caballo',
        caption:
          'Retrato de pieza. Modelos: Chess Set de Riley Queen, Poly Haven (CC0).',
      },
      {
        src: '/projects/quiet-move/bishop.webp',
        width: 1440,
        height: 900,
        alt: 'Retrato cromado del alfil con el rótulo BISHOP',
        label: 'Alfil',
        caption:
          'Retrato de pieza. Modelos: Chess Set de Riley Queen, Poly Haven (CC0).',
      },
    ],
    challenge:
      '¿Cómo presentar seis piezas de ajedrez como una exposición recorrible en el navegador?',
    solution:
      'Organicé el recorrido en cuatro actos anclados en una carta de cristal, con un máximo de tres contextos WebGL a la vez y alternativas para movimiento reducido o equipos sin WebGL2.',
    result:
      'La suite de Playwright recorre los cuatro actos a 375, 768, 1024 y 1440 px.',
  },
  {
    id: 'tempo',
    name: 'Tempo',
    category: 'Diseño UI/UX y Frontend',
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
    outcome: 'Cambio de acabado sin que se desplacen los controles.',
    cover: '/projects/tempo/cover.webp',
    coverLight: '/projects/tempo/cover-light.webp',
    images: [
      {
        src: '/projects/tempo/hero-dark-pine.png',
        width: 1920,
        height: 1080,
        alt: 'Hero de Tempo en modo oscuro con edición Pine Cloth flotante',
        label: 'Hero · Oscuro',
        caption:
          'Hero flotante en 3 columnas — edición Pine Cloth en modo oscuro (#141413).',
      },
      {
        src: '/projects/tempo/hero-light-pine.png',
        width: 1920,
        height: 1080,
        alt: 'Hero de Tempo en modo claro Morning Limestone con edición Pine Cloth',
        label: 'Hero · Claro',
        caption:
          'Sistema de tokens semánticos en tema claro Morning Limestone (#F4F3EF).',
      },
      {
        src: '/projects/tempo/hero-dark-chalk.png',
        width: 1440,
        height: 900,
        alt: 'Hero de Tempo mostrando el acabado Raw Chalk en modo oscuro sin halo',
        label: 'Acabado · Chalk',
        caption:
          'Cambio de acabado alineado al píxel (Pine / Graphite / Chalk) con CTA fijo de 272 px.',
      },
      {
        src: '/projects/tempo/inside-weekly-dark.png',
        width: 1440,
        height: 900,
        alt: 'Visor de páginas impresas de Tempo mostrando la vista semanal vertical',
        label: 'Visor · 5 Páginas',
        caption:
          'Navegador físico de 5 diseños impresos (Anual, Mensual, Semanal, Diario y Notas).',
      },
    ],
    challenge:
      '¿Cómo mostrar los acabados y el interior de una agenda física en una página de producto?',
    solution:
      'Alineé las imágenes de los tres acabados y fijé el ancho de los controles para que la composición se mantuviera estable al cambiar de opción. Diseñé un visor con pestañas navegables por teclado para explorar las páginas impresas.',
    result:
      'En Chromium, los botones y las etiquetas registraron 0 px de desplazamiento al cambiar de acabado. El visor permite recorrer cinco diseños de página y respeta la preferencia de movimiento reducido.',
  },
  {
    id: 'reservecore',
    name: 'ReserveCore',
    category: 'Backend',
    description: 'Motor de reservas para cupos limitados y asientos numerados.',
    stack: ['Java', 'Spring Boot', 'PostgreSQL'],
    outcome: 'Reserva atómica sin sobreventa.',
    diagram: 'reservecore',
    images: [
      {
        alt: 'Ejemplo: 100 solicitudes simultáneas compiten por el último asiento. La reserva atómica asigna el asiento a una sola solicitud y las otras 99 se quedan sin cupo.',
        label: 'Reserva concurrente',
        caption:
          'En este ejemplo, una de 100 solicitudes retiene el último asiento y las otras 99 se quedan sin cupo.',
      },
    ],
    challenge:
      '¿Cómo evitar que dos personas reserven el último asiento al mismo tiempo?',
    solution:
      'Diseñé y desarrollé un motor de reservas en Java con Spring Boot. Agrupé la asignación de los asientos en una sola transacción de PostgreSQL para evitar que una reserva de varios tramos quedara a medias.',
    result:
      'Si dos personas solicitan el último asiento, solo una puede retenerlo. Si la reserva vence, el asiento vuelve a estar disponible.',
  },
  {
    id: 'skyrecover',
    name: 'SkyRecover',
    category: 'Backend',
    inProgress: true,
    description:
      'Motor de búsqueda de rutas alternativas ante cancelaciones en una red aérea ficticia centrada en Panamá.',
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Python', 'Grafos temporales'],
    outcome: 'Rutas candidatas con conexiones viables y cupos suficientes.',
    diagram: 'skyrecover',
    images: [
      {
        alt: 'Ejemplo: se cancela el vuelo directo de Panamá a Miami. La ruta candidata pasa por Bogotá, con tiempo suficiente para la conexión y cupos en ambos tramos.',
        label: 'Ruta alternativa',
        caption:
          'Si se cancela el vuelo directo de Panamá a Miami, una alternativa puede pasar por Bogotá si hay tiempo para conectar y cupos en ambos tramos.',
      },
    ],
    challenge:
      'Tras una cancelación, ¿cómo encontrar otra ruta en la que pueda viajar todo el grupo?',
    solution:
      'Desarrollé en Java el sistema que identifica a los pasajeros afectados. En Python, modelé los vuelos como un grafo temporal para buscar rutas que respeten los tiempos de conexión.',
    result:
      'En las simulaciones, el motor descarta las conexiones que el grupo no alcanzaría y comprueba que haya plazas para todos en cada tramo.',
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
      { name: 'Java', core: true },
      { name: 'Fastify', core: true },
      { name: 'Node.js' },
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
  {
    category: 'IA y agentes',
    items: [
      { name: 'Orquestación de agentes' },
      { name: 'Claude Code' },
      { name: 'Codex' },
      { name: 'Servidores MCP (uso)' },
      { name: 'Revisión de código generado' },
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
  current?: boolean
}

export const experience: Job[] = [
  {
    role: 'Programador',
    company: 'Servicios Turísticos Panameños',
    period: 'Ene 2026 — Actualidad',
    current: true,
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
  level: string
  degree: string
  institution: string
  period: string
  details?: string[]
}

export const education: Education[] = [
  {
    level: 'Universitaria',
    degree: 'Licenciatura en Desarrollo de Software',
    institution: 'Universidad Tecnológica de Panamá',
    period: '2022 — 2025',
  },
  {
    level: 'Educación media',
    degree: 'Bachiller en Tecnología Informática',
    institution: 'I.P.T. Jeptha B. Duncan',
    period: '2019 — 2021',
  },
]

export type Certification = {
  name: string
  issuer: string
  status: 'completed' | 'in-progress'
  topics: string[]
  // Opcionales: sin valor no se muestra nada.
  date?: string
  url?: string
}

export const certifications: Certification[] = [
  {
    name: 'Oracle database SQL',
    issuer: 'Oracle',
    status: 'in-progress',
    topics: ['Consultas SQL', 'DML', 'DDL', 'Transacciones'],
  },
  {
    name: 'AWS Cloud Foundations',
    issuer: 'Amazon Web Services',
    status: 'completed',
    topics: [
      'Conceptos de nube',
      'Seguridad',
      'Redes',
      'Cómputo',
      'Bases de datos',
    ],
  },
  {
    name: 'Scrum Fundamentals Certified (SFC)',
    issuer: 'SCRUMstudy',
    status: 'completed',
    topics: ['Roles', 'Eventos', 'Artefactos'],
  },
]

export type Contact = {
  label: string
  value: string
  href: string
}

export const contacts: Contact[] = [
  {
    label: 'Email',
    value: 'javierh3r@gmail.com',
    href: 'mailto:javierh3r@gmail.com',
  },
  {
    label: 'GitHub',
    value: 'github.com/javierhr1',
    href: 'https://github.com/javierhr1',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/javierhr1',
    href: 'https://linkedin.com/in/javierhr1',
  },
]
