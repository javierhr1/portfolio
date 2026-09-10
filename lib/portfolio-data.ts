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

export type Project = {
  id: string
  name: string
  shortName: string
  category: string
  description: string
  stack: string[]
  outcome: string
  challenge: string
  contributions: string[]
  context: string
}

export const projects: Project[] = [
  {
    id: 'versal',
    name: 'Versal',
    shortName: 'Versal',
    category: 'Proyecto personal',
    description:
      'Plataforma para publicar historias y capítulos, guardar favoritos y apoyar a autores con donaciones.',
    stack: ['Fastify', 'Node.js', 'MongoDB', 'Docker', 'Stripe', 'Next.js'],
    outcome: 'Publicación y apoyo a autores con Stripe.',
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
