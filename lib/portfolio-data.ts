export const profile = {
  name: 'Javier Hernández',
  handle: 'javierh3r',
  host: 'dev',
  role: 'Full-Stack Developer',
  tagline:
    'Construyendo software escalable, APIs robustas y experiencias digitales.',
  location: 'Panamá, Panamá',
  shell: 'zsh 5.9',
  distro: 'Windows 11 / WSL',
  wm: 'Hyprland + Celestia Shell',
  uptime: 'siempre aprendiendo',
  bio: [
    'Desarrollador Full Stack con experiencia en desarrollo web y móvil,',
    'integración de APIs REST y diseño de arquitecturas escalables.',
    'Apasionado por construir software mantenible, de alto rendimiento',
    'y orientado a resultados.',
  ],
  languages: [
    { name: 'Español', level: 'Nativo' },
    { name: 'Inglés', level: 'Intermedio' },
  ],
}

export type Project = {
  name: string
  description: string
  stack: string[]
  status: 'deployed' | 'wip' | 'archived'
  repo?: string
  demo?: string
  stats?: { label: string; value: string }[]
}

export const projects: Project[] = [
  {
    name: 'Versal',
    description:
      'Plataforma de lectura y publicación para gestión de historias, capítulos y usuarios. Integración de Stripe para compra de monedas virtuales destinadas a donaciones.',
    stack: ['Fastify', 'Node.js', 'MongoDB', 'Docker', 'Stripe', 'Next.js'],
    status: 'deployed',
    repo: 'github.com/javierh3r/versal',
    stats: [
      { label: 'Usuarios', value: '50+' },
      { label: 'Historias', value: '120+' },
    ],
  },
  {
    name: 'Sistema de Gestión de Inventarios',
    description:
      'Backend completo para gestión de inventarios con APIs REST, persistencia JPA y arquitectura en capas.',
    stack: ['Java', 'Spring Boot', 'JPA', 'MySQL', 'REST API', 'Tailwind CSS'],
    status: 'deployed',
    repo: 'github.com/javierh3r/inventory-system',
    stats: [
      { label: 'Endpoints', value: '35+' },
      { label: 'Entidades', value: '12' },
    ],
  },
]

// `core: true` marca las tecnologías que usas a diario / dominas mejor.
export type SkillGroup = {
  category: string
  items: { name: string; core?: boolean }[]
}

export const skills: SkillGroup[] = [
  {
    category: 'Lenguajes',
    items: [
      { name: 'Java', core: true },
      { name: 'Kotlin', core: true },
      { name: 'JavaScript', core: true },
      { name: 'TypeScript', core: true },
      { name: 'SQL', core: true },
    ],
  },
  {
    category: 'Frontend',
    items: [
      { name: 'Vue.js / Nuxt', core: true },
      { name: 'React Native', core: true },
      { name: 'Next.js' },
      { name: 'Tailwind CSS' },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js', core: true },
      { name: 'Fastify' },
      { name: 'Spring Boot', core: true },
      { name: 'REST APIs', core: true },
    ],
  },
  {
    category: 'Bases de Datos',
    items: [
      { name: 'MySQL' },
      { name: 'PostgreSQL' },
      { name: 'SQL Server' },
      { name: 'MongoDB' },
      { name: 'Supabase' },
    ],
  },
  {
    category: 'Herramientas',
    items: [
      { name: 'Git', core: true },
      { name: 'Docker' },
      { name: 'Stripe' },
      { name: 'Figma' },
      { name: 'CI/CD' },
    ],
  },
]

export type Job = {
  role: string
  company: string
  period: string
  location: string
  points: string[]
}

export const experience: Job[] = [
  {
    role: 'Programador',
    company: 'Servicios Turísticos Panameños',
    period: 'Ene 2026 — Actualidad',
    location: 'Panamá',
    points: [
      'Desarrollo completo de un portal corporativo de reservaciones con autenticación JWT, panel administrativo, control de permisos y consumo de APIs externas.',
      'Desarrollo de una plataforma multibrand utilizando una única base de código en Vue.js y Nuxt, reduciendo la duplicidad de desarrollo para nuevas marcas.',
      'Desarrollo de una aplicación móvil interna con React Native y Redux para la gestión operativa de flota, seguimiento de vehículos, registro de movimientos y control de daños.',
    ],
  },
  {
    role: 'Pasante de Desarrollo',
    company: 'The Factory HKA Corp.',
    period: 'May 2025 — Oct 2025',
    location: 'Panamá',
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
