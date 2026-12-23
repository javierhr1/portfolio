import * as es from './portfolio-data'

export type Lang = 'es' | 'en'

// Solo se traducen los textos; nombres, enlaces, fechas y tecnologías salen del original.
type ProjectText = {
  category: string
  description: string
  outcome: string
  challenge: string
  solution: string
  result: string
  images: [alt: string, label: string, caption: string][]
}

const projectsEn: Record<string, ProjectText> = {
  tempo: {
    category: 'UI/UX design and Frontend',
    description:
      'Product landing page for a physical study planner with interchangeable finishes, light/dark theme and a printed-page viewer.',
    outcome: 'Switching finishes never shifts the controls.',
    challenge:
      'How do you show the finishes and the inside of a physical planner on a product page?',
    solution:
      'I aligned the images of the three finishes and fixed the width of the controls so the layout stays put when switching. I designed a keyboard-navigable tabbed viewer to explore the printed pages.',
    result:
      'In Chromium, buttons and labels measured 0 px of shift when changing finish. The viewer covers five page layouts and respects the reduced-motion preference.',
    images: [
      [
        'Tempo hero in dark mode with the floating Pine Cloth edition',
        'Hero · Dark',
        'Three-column floating hero — Pine Cloth edition in dark mode (#141413).',
      ],
      [
        'Tempo hero in the light Morning Limestone theme with the Pine Cloth edition',
        'Hero · Light',
        'Semantic token system in the Morning Limestone light theme (#F4F3EF).',
      ],
      [
        'Tempo hero showing the Raw Chalk finish in dark mode without halo',
        'Finish · Chalk',
        'Pixel-aligned finish switch (Pine / Graphite / Chalk) with a fixed 272 px CTA.',
      ],
      [
        'Tempo printed-page viewer showing the vertical weekly view',
        'Viewer · 5 pages',
        'Physical browser of 5 printed layouts (Yearly, Monthly, Weekly, Daily and Notes).',
      ],
    ],
  },
  versal: {
    category: 'Full-Stack and UI design',
    description:
      'Platform to publish stories and chapters, save favorites and support authors with donations.',
    outcome: 'Publishing and author support with Stripe.',
    challenge:
      'How do you bring chapter-by-chapter writing, long-term reading and author support into one platform?',
    solution:
      'I integrated Tiptap into a private studio so each author can edit and organize the manuscript before publishing chapters. I stored progress per chapter so readers can resume, and integrated Stripe to buy coins that can be donated to authors.',
    result:
      'Every published work has a page with synopsis and chapters. The reader lets you adjust typography and save bookmarks, and the library shows progress for each work.',
    images: [
      [
        'Story page for La memoria del faro in Versal with cover, synopsis and chapter list',
        'Story page',
        'Published story page with synopsis, chapters, library and favorites.',
      ],
      [
        'Versal chapter reader in dark mode with font-size settings and side navigation',
        'Reader',
        'Immersive reading interface with type controls, soft mode and bookmarks.',
      ],
      [
        'Versal author studio showing published manuscripts and the new story action',
        'Studio',
        'Private author desk to create, order and publish manuscripts.',
      ],
      [
        'Personal library in Versal with reading, saved and favorite tabs and a progress bar',
        'Library',
        'Library with persistent reading progress, filters and private notes.',
      ],
    ],
  },
  reservecore: {
    category: 'Backend',
    description: 'Booking engine for limited capacity and numbered seats.',
    outcome: 'Atomic booking with no overselling.',
    challenge:
      'How do you stop two people from booking the last seat at the same time?',
    solution:
      'I designed and built a booking engine in Java with Spring Boot. I grouped seat allocation into a single PostgreSQL transaction so a multi-leg booking can never be left half done.',
    result:
      'If two people request the last seat, only one can hold it. If the hold expires, the seat becomes available again.',
    images: [
      [
        'Example: 100 simultaneous requests compete for the last seat. The atomic booking gives it to one request and the other 99 get no seat.',
        'Concurrent booking',
        'In this example, one of 100 requests holds the last seat and the other 99 get none.',
      ],
    ],
  },
  skyrecover: {
    category: 'Backend',
    description:
      'Search engine for alternative routes after cancellations in a fictional air network centered on Panama.',
    outcome: 'Candidate routes with viable connections and enough seats.',
    challenge:
      'After a cancellation, how do you find another route the whole group can fly?',
    solution:
      'I built in Java the system that identifies affected passengers. In Python, I modeled flights as a temporal graph to search routes that respect connection times.',
    result:
      'In simulations, the engine discards connections the group would miss and checks there are seats for everyone on every leg.',
    images: [
      [
        'Example: the direct flight from Panama to Miami is cancelled. The candidate route goes through Bogotá, with enough connection time and seats on both legs.',
        'Alternative route',
        'If the direct Panama–Miami flight is cancelled, an alternative can go through Bogotá if there is time to connect and seats on both legs.',
      ],
    ],
  },
  'quiet-move': {
    category: 'Frontend and 3D',
    description:
      'Digital 3D chess exhibition: six Staunton pieces across four acts.',
    outcome: 'No backend: models, fonts and scripts ship from the same origin.',
    challenge:
      'How do you present six chess pieces as an exhibition you can walk through in the browser?',
    solution:
      'I organized the journey into four acts anchored by a glass card, with at most three WebGL contexts at a time and fallbacks for reduced motion or devices without WebGL2.',
    result:
      'The Playwright suite walks all four acts at 375, 768, 1024 and 1440 px.',
    images: [
      [
        'QUIET MOVE cover: a chrome knight over a glass card with a large title',
        'Cover',
        'Cover with the piece behind a glass card over a board.',
      ],
      [
        'Chrome portrait of the knight labeled KNIGHT',
        'Knight',
        'Piece portrait. Models: Chess Set by Riley Queen, Poly Haven (CC0).',
      ],
      [
        'Chrome portrait of the bishop labeled BISHOP',
        'Bishop',
        'Piece portrait. Models: Chess Set by Riley Queen, Poly Haven (CC0).',
      ],
    ],
  },
}

const jobsEn = [
  {
    role: 'Programmer',
    period: 'Jan 2026 — Present',
    location: 'Panama',
    points: [
      'Independently developed a vehicle booking portal with an admin panel, JWT authentication and per-company permissions.',
      'Built a multi-brand platform in Vue.js and Nuxt with dynamic components and per-brand configuration to avoid duplicating work.',
      'Developed an internal React Native and Redux app to record vehicle movements and damage, replacing manual fleet-management processes.',
    ],
  },
  {
    role: 'Development Intern',
    period: 'May 2025 — Oct 2025',
    location: 'Panama',
    points: [
      'Development of an Android order-management app with Kotlin.',
      'Development of a Java middleware using a modular TCP server to exchange JSON messages.',
      'MVVM architecture with Hilt, Coroutines and SharedFlow for robust session handling and decoupled logic.',
    ],
  },
]

function localize(lang: Lang) {
  if (lang === 'es') {
    return {
      profile: es.profile,
      projects: es.projects,
      skills: es.skills,
      experience: es.experience,
      education: es.education,
      certifications: es.certifications,
      contacts: es.contacts,
    }
  }
  const topicsEn = [
    ['SQL queries', 'DML', 'DDL', 'Transactions'],
    ['Cloud concepts', 'Security', 'Networking', 'Compute', 'Databases'],
    ['Roles', 'Events', 'Artifacts'],
  ]
  const skillsEn: Record<string, string> = {
    'Orquestación de agentes': 'Agent orchestration',
  }
  const educationEn = [
    'B.S. in Software Development',
    'High School Diploma in Computer Technology',
  ]
  return {
    profile: {
      ...es.profile,
      role: 'Full-Stack Developer',
      tagline:
        'Web and mobile application development, corporate portals and API integration.',
      about: {
        lead: 'I build complete web and mobile products, from the database to the last animation.',
        support:
          'I work on booking portals, multi-brand platforms and internal apps that replace manual processes. Before I start coding, I like to understand the process behind them.',
      },
      languages: [
        { name: 'Spanish', level: 'Native' },
        { name: 'English', level: 'Intermediate' },
      ],
    },
    projects: es.projects.map((project) => {
      const { images, ...text } = projectsEn[project.id]
      return {
        ...project,
        ...text,
        stack: project.stack.map((item) =>
          item === 'Grafos temporales' ? 'Temporal graphs' : item,
        ),
        images: project.images?.map((image, i) => ({
          ...image,
          alt: images[i][0],
          label: images[i][1],
          caption: images[i][2],
        })),
      }
    }),
    skills: es.skills.map((group) => ({
      ...group,
      category:
        {
          'Bases de Datos': 'Databases',
          Herramientas: 'Tools',
        }[group.category] ?? group.category,
      items: group.items.map((item) => ({
        ...item,
        name: skillsEn[item.name] ?? item.name,
      })),
    })),
    experience: es.experience.map((job, i) => ({ ...job, ...jobsEn[i] })),
    education: es.education.map((item, i) => ({
      ...item,
      level: ['University', 'High school'][i],
      degree: educationEn[i],
    })),
    certifications: es.certifications.map((item, i) => ({
      ...item,
      topics: topicsEn[i],
    })),
    contacts: es.contacts,
  }
}

export const content = { es: localize('es'), en: localize('en') }

export const ui = {
  es: {
    title: 'Javier Hernández | Desarrollador Full-Stack en Panamá',
    description:
      'Aplicaciones web y móviles, portales corporativos e integración de APIs. Conoce los proyectos y la experiencia de Javier Hernández, desarrollador Full-Stack en Panamá.',
    skip: 'Saltar al contenido',
    home: 'Inicio',
    hero: 'Portada',
    mainNav: 'Navegación principal',
    navProjects: 'Proyectos',
    navExperience: 'Experiencia',
    navContact: 'Contacto',
    navCv: 'CV',
    menu: 'Menú',
    langToggle: 'EN',
    langAria: 'Switch to English',
    themeToggle: 'Cambiar tema',
    pause: 'Pausar',
    play: 'Reanudar',
    pauseAria: 'Pausar animación',
    playAria: 'Reanudar animación',
    viewProjects: 'Ver proyectos',
    getInTouch: 'Contactar',
    localTime: 'Ubicación y hora local',
    country: 'Panamá',
    scrollHint: 'Bajar',
    skipLoader: 'Clic o tecla para saltar',
    projectsTitle: 'Proyectos',
    openCase: 'Ver caso',
    visitSite: 'Visitar web',
    visitSiteLabel: 'Visitar web de {name} (se abre en una pestaña nueva)',
    inProgress: 'En desarrollo',
    stack: 'Tecnologías',
    experienceTitle: 'Experiencia',
    workTitle: 'Trayectoria laboral',
    topics: 'Temas',
    credential: 'Ver credencial',
    educationTitle: 'Formación',
    certificationsTitle: 'Certificaciones',
    ongoing: 'En curso',
    completed: 'Completada',
    aboutTitle: 'Sobre mí',
    now: 'Ahora',
    languages: 'Idiomas',
    skillsTitle: 'Habilidades',
    contactTitle: 'Escríbeme cuando quieras.',
    contactSupport: 'Por correo o LinkedIn. Mi código está en GitHub.',
    contactMail: 'Correo',
    copyEmail: 'Copiar correo',
    copied: 'Copiado',
    copyFailed: 'No se pudo copiar. El correo quedó seleccionado.',
    downloadCv: 'Descargar PDF',
    credits:
      'Transición de tema inspirada en Ink Bleed (Codemure, licencia MIT).',
    challenge: 'El reto',
    solution: 'Cómo lo resolví',
    result: 'Resultado',
    resultSoFar: 'Resultado hasta ahora',
    close: 'Cerrar',
    prev: 'Captura anterior',
    next: 'Siguiente captura',
  },
  en: {
    title: 'Javier Hernández | Full-Stack Developer in Panama',
    description:
      'Web and mobile application development, corporate portals and API integration. Projects and experience of Javier Hernández, Full-Stack developer in Panama.',
    skip: 'Skip to content',
    home: 'Home',
    hero: 'Cover',
    mainNav: 'Main navigation',
    navProjects: 'Projects',
    navExperience: 'Experience',
    navContact: 'Contact',
    navCv: 'CV',
    menu: 'Menu',
    langToggle: 'ES',
    langAria: 'Cambiar a español',
    themeToggle: 'Toggle theme',
    pause: 'Pause',
    play: 'Play',
    pauseAria: 'Pause animation',
    playAria: 'Resume animation',
    viewProjects: 'View projects',
    getInTouch: 'Contact',
    localTime: 'Location and local time',
    country: 'Panama',
    scrollHint: 'Scroll',
    skipLoader: 'Click or key to skip',
    projectsTitle: 'Projects',
    openCase: 'View case',
    visitSite: 'Visit site',
    visitSiteLabel: 'Visit site: {name} (opens in a new tab)',
    inProgress: 'In progress',
    stack: 'Stack',
    experienceTitle: 'Experience',
    workTitle: 'Work history',
    topics: 'Topics',
    credential: 'View credential',
    educationTitle: 'Education',
    certificationsTitle: 'Certifications',
    ongoing: 'In progress',
    completed: 'Completed',
    aboutTitle: 'About me',
    now: 'Now',
    languages: 'Languages',
    skillsTitle: 'Skills',
    contactTitle: 'Write to me anytime.',
    contactSupport: 'By email or LinkedIn. My code is on GitHub.',
    contactMail: 'Email',
    copyEmail: 'Copy email',
    copied: 'Copied',
    copyFailed: 'Could not copy. The email address is selected.',
    downloadCv: 'Download PDF',
    credits: 'Theme transition inspired by Ink Bleed (Codemure, MIT license).',
    challenge: 'Challenge',
    solution: 'How I solved it',
    result: 'Result',
    resultSoFar: 'Result so far',
    close: 'Close',
    prev: 'Previous screenshot',
    next: 'Next screenshot',
  },
}
