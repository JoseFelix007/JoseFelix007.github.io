export interface SocialLink {
  id: string;
  label: string;
  href: string;
  handle: string;
}

export interface ProcessStep {
  id: string;
  pill: string;
  code: string;
  title: string;
  description: string;
  deliverable: string;
}

export const siteConfig = {
  // Identidad base
  name: 'José Felix',
  brand: 'JOSEFELIX',
  shortName: 'josefelix.dev',
  role: 'Backend Engineer & Software Architecture',
  location: 'Perú · UTC-5 · Remoto',
  availability: {
    active: true,
    label: 'Backend & Software Architecture · Remoto / Perú',
  },

  // Bandera para la sección Notas de arquitectura (Oculta por ahora; MDX conservados como borradores)
  features: {
    showArchitectureNotes: false,
  },

  // Metadatos SEO
  meta: {
    title: 'José Felix — Backend Engineer & Software Architecture',
    description:
      'Diseño, evoluciono y opero sistemas backend en .NET, Laravel y Java. Fronteras de dominio claras, integridad relacional y evolución sin rupturas en producción.',
  },

  // Hero Editorial + Técnico (titular breve y directo)
  hero: {
    badge: 'Backend & Architecture',
    eyebrow: 'José Felix · Software Engineer · Systems Design & Cloud',
    headlineLine1: 'SISTEMAS QUE',
    headlineLine2: 'PERDURAN',
    subheadline:
      'Diseño, evoluciono y opero backends en .NET, Laravel y Java. Traduzco reglas de negocio complejas en arquitecturas claras, mantenibles y predecibles en producción.',
    primaryCta: {
      label: 'Ver sistemas',
      href: '#sistemas',
    },
    secondaryCta: {
      label: 'Descargar CV',
      href: '/jose-felix-cv.pdf',
    },
  },

  // Bloque Bento Interactivo
  bento: {
    statementTitle: 'Menos acoplamiento accidental. Más sistemas legibles.',
    statementBody:
      'La arquitectura no consiste en sumar capas por tendencia: es definir fronteras claras, proteger la integridad de los datos y lograr que cada cambio en producción sea seguro de desplegar y simple de depurar.',
    focusCard: {
      tag: 'Enfoque arquitectónico',
      title: 'Dominio primero, framework después',
      description:
        'Aíslo las reglas de negocio de los detalles de infraestructura para que módulos de facturación, RR. HH. y servicios SaaS evolucionen sin reescrituras traumáticas.',
      metricLabel: 'Criterio central',
      metricValue: 'Bajo acoplamiento',
    },
    environmentCard: {
      tag: 'Entorno real',
      title: 'Multi-runtime & continuidad legacy',
      description:
        'Convivencia controlada entre servicios modernos (.NET 8+, Laravel, Go) y plataformas críticas heredadas sobre Linux, SQL, Docker y Azure.',
      highlights: ['.NET / C#', 'Laravel', 'Java', 'SQL', 'Linux', 'Docker'],
    },
    processCard: {
      tag: 'Cómo diseño sistemas',
      steps: [
        {
          id: 'step-01',
          pill: 'Step 01',
          code: '01',
          title: 'Modelo e invariantes',
          description:
            'Identifico entidades críticas, consistencia transaccional y reglas de negocio no negociables antes de elegir librerías o infraestructura.',
          deliverable: 'Modelo SQL + fronteras de dominio',
        },
        {
          id: 'step-02',
          pill: 'Step 02',
          code: '02',
          title: 'Contratos y desacople',
          description:
            'Defino interfaces explícitas entre APIs, lógica de negocio y clientes (Vue, React o Desktop) para reducir regresiones y dependencias ocultas.',
          deliverable: 'Contratos API + módulos aislados',
        },
        {
          id: 'step-03',
          pill: 'Step 03',
          code: '03',
          title: 'Evolución sin cortes',
          description:
            'Al intervenir sistemas legacy, priorizo cambios incrementales e interoperabilidad controlada protegiendo la continuidad operativa diaria.',
          deliverable: 'Migración progresiva segura',
        },
        {
          id: 'step-04',
          pill: 'Step 04',
          code: '04',
          title: 'Operación reproducible',
          description:
            'Estandarizo entornos en Linux y Docker y documento decisiones técnicas clave para que cualquier integrante del equipo pueda operar el sistema.',
          deliverable: 'Entorno reproducible + ADRs',
        },
      ] satisfies ProcessStep[],
    },
  },

  // Formación académica
  education: {
    degree: 'Ingeniería Informática',
    institution: 'Pontificia Universidad Católica del Perú (PUCP)',
    period: 'Mar 2015 — Dic 2021',
    honors: 'Beca Excelencia Académica del Pronabec',
  },

  // Sobre mí y Contacto (personalidad real y directa)
  about: {
    title: 'Ingeniería con criterio de sistemas',
    paragraphs: [
      'Soy egresado de Ingeniería Informática (PUCP, Perú), enfocado en diseñar y operar software que siga siendo mantenible años después de su lanzamiento. Trabajo principalmente en ecosistemas .NET, Laravel/PHP y Java, apoyado en Linux, SQL y frontends claros en Vue y React.',
      'Me interesa entender el porqué detrás de cada trade-off arquitectónico antes que perseguir modas. Fuera de la terminal suelo estar en juegos de mesa de estrategia: igual que un sistema en producción, un buen tablero exige leer dependencias, anticipar cuellos de botella y adaptarse con criterio.',
    ],
    principles: [
      'Modelar bien los datos evita la mitad de los bugs de aplicación.',
      'Estabilidad operativa primero; modernizar por etapas y con evidencia.',
      'Un sistema bien documentado y automatizado escala mejor que uno ingenioso.',
    ],
    ctaHeading: '¿Conversamos sobre arquitectura o tu próximo reto backend?',
    ctaDescription:
      'Si necesitas diseñar, estabilizar o evolucionar sistemas reales en producción, escríbeme directo por correo o LinkedIn.',
  },

  contact: {
    email: 'jafelixramos@gmail.com',
    cvUrl: '/jose-felix-cv.pdf',
    socials: [
      {
        id: 'github',
        label: 'GitHub',
        href: 'https://github.com/JoseFelix007',
        handle: 'github.com/JoseFelix007',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/j-felix/',
        handle: 'in/j-felix',
      },
      {
        id: 'whatsapp',
        label: 'WhatsApp',
        href: 'https://api.whatsapp.com/send?phone=51990013609&text=Hola%20Jos%C3%A9%20Felix%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20conversar.',
        handle: '+51 990 013 609',
      },
    ] satisfies SocialLink[],
  },
} as const;
