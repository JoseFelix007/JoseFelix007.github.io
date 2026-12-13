import type { ProcessStep } from '@/data/site';

export type Locale = 'es' | 'en';

// Prefijo base de la versión actual (cámbialo a '' cuando v2 pase a ser la raíz principal)
export const V2_BASE = '/v2';

export interface LocalizedContent {
  langName: string;
  switchLabel: string;
  switchAria: string;
  meta: {
    title: string;
    description: string;
  };
  skipToContent: string;
  nav: {
    ariaLabel: string;
    mobileAriaLabel: string;
    home: string;
    approach: string;
    experience: string;
    systems: string;
    notes: string;
    stack: string;
    contact: string;
    navigate: string;
    openMenu: string;
    themeToggleAria: string;
    shortcutsAria: string;
  };
  hero: {
    eyebrow: string;
    availability: string;
    badge: string;
    headlineLine1: string;
    headlineLine2: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
  };
  diagram: {
    ariaLabel: string;
    svgTitle: string;
    headerTitle: string;
    headerSub: string;
    tagLeft: string;
    tagRight: string;
    labelHttp: string;
    labelEvents: string;
    labelCachePath: string;
    clientTag: string;
    clientTitle: string;
    clientSub: string;
    apiTag: string;
    apiTitle: string;
    apiSub: string;
    queueTag: string;
    queueTitle: string;
    queueSub: string;
    cacheTag: string;
    cacheTitle: string;
    cacheSub: string;
    dbTag: string;
    dbTitle: string;
    dbSub: string;
  };
  bento: {
    eyebrow: string;
    statementTitle: string;
    statementBody: string;
    focusCard: {
      tag: string;
      title: string;
      description: string;
      metricLabel: string;
      metricValue: string;
      metricBadge: string;
    };
    environmentCard: {
      tag: string;
      title: string;
      description: string;
      highlights: string[];
    };
    processCard: {
      tag: string;
      outputPrefix: string;
      tablistAria: string;
      steps: ProcessStep[];
    };
  };
  sections: {
    experience: {
      title: string;
      subtitle: string;
      show: string;
      hide: string;
    };
    systems: {
      title: string;
      subtitle: string;
      allFilter: string;
      filterAria: string;
      problem: string;
      decisions: string;
      outcome: string;
      readMore: string;
      backLink: string;
      repoLink: string;
      liveLink: string;
    };
    notes: {
      title: string;
      subtitle: string;
      badge: string;
      readingSuffix: string;
      backLink: string;
    };
    stack: {
      title: string;
      subtitle: string;
    };
    about: {
      title: string;
      subtitle: string;
      heading: string;
      portraitAlt: string;
      paragraphs: string[];
      educationLabel: string;
      degree: string;
      institution: string;
      period: string;
      honors: string;
      principlesLabel: string;
      principles: string[];
      directBadge: string;
      ctaHeading: string;
      ctaDescription: string;
      sendEmail: string;
      otherChannels: string;
    };
  };
  copyEmail: {
    copied: string;
  };
  palette: {
    title: string;
    placeholder: string;
    empty: string;
    groupNav: string;
    groupActions: string;
    moveHint: string;
    runHint: string;
    items: {
      home: string;
      approach: string;
      experience: string;
      systems: string;
      notes: string;
      stack: string;
      contact: string;
      copyEmail: string;
      copyHint: string;
      toggleTheme: string;
      toggleLang: string;
      togglePulses: string;
      openShortcuts: string;
      openGithub: string;
      openLinkedin: string;
      openWhatsapp: string;
      downloadCv: string;
      openV1: string;
    };
  };
  shortcuts: {
    title: string;
    subtitle: string;
    closeAria: string;
    groupGlobal: string;
    groupSections: string;
    footerTip: string;
    items: {
      palette: string;
      help: string;
      theme: string;
      lang: string;
      copyEmail: string;
      pulses: string;
      close: string;
      jumpSections: string;
    };
  };
  announcements: {
    darkEnabled: string;
    lightEnabled: string;
    emailCopied: string;
    pulsesPaused: string;
    pulsesResumed: string;
  };
  footer: {
    location: string;
    stackNote: string;
    shortcutsLabel: string;
  };
}

export const uiContent: Record<Locale, LocalizedContent> = {
  es: {
    langName: 'Español',
    switchLabel: 'EN',
    switchAria: 'Cambiar idioma a inglés',
    meta: {
      title: 'José Felix — Backend Engineer & Software Architecture',
      description:
        'Diseño, evoluciono y opero sistemas backend en .NET, Laravel y Java. Fronteras de dominio claras, integridad relacional y evolución sin rupturas en producción.',
    },
    skipToContent: 'Saltar al contenido principal',
    nav: {
      ariaLabel: 'Navegación principal',
      mobileAriaLabel: 'Navegación móvil',
      home: 'Inicio',
      approach: 'Enfoque',
      experience: 'Experiencia',
      systems: 'Sistemas',
      notes: 'Notas',
      stack: 'Stack',
      contact: 'Contacto',
      navigate: 'Buscar',
      openMenu: 'Abrir menú de navegación',
      themeToggleAria: 'Cambiar entre modo claro y oscuro',
      shortcutsAria: 'Ver atajos de teclado',
    },
    hero: {
      eyebrow: 'José Felix · Software Engineer · Systems Design & Cloud',
      availability: 'Backend & Software Architecture · Remoto / Perú',
      badge: 'Backend & Architecture',
      headlineLine1: 'SISTEMAS QUE',
      headlineLine2: 'PERDURAN',
      subheadline:
        'Diseño, evoluciono y opero backends en .NET, Laravel y Java. Traduzco reglas de negocio complejas en arquitecturas claras, mantenibles y predecibles en producción.',
      primaryCta: 'Ver sistemas',
      secondaryCta: 'Descargar CV',
    },
    diagram: {
      ariaLabel:
        'Diagrama de arquitectura de referencia: Clientes hacia Backend Core, ramificado a Caché, Colas asíncronas y Base Relacional SQL',
      svgTitle:
        'Flujo de arquitectura: Clientes hacia Backend Core, ramificado a Caché y a Colas con Base Relacional SQL',
      headerTitle: 'ARQUITECTURA DE REFERENCIA',
      headerSub: '/ DOMINIO · CONTRATOS · PERSISTENCIA',
      tagLeft: 'MODULAR',
      tagRight: 'ACID & DESACOPLADO',
      labelHttp: 'REST / HTTP',
      labelEvents: 'EVENTOS',
      labelCachePath: 'LECTURA RÁPIDA · CACHE / ESTADO',
      clientTag: 'CLIENTES',
      clientTitle: 'Web & Desktop',
      clientSub: 'Vue · React · .NET UI',
      apiTag: 'API & DOMINIO',
      apiTitle: 'Backend Core',
      apiSub: '.NET · Laravel · Java',
      queueTag: 'PROCESO ASYNC',
      queueTitle: 'Queues & Jobs',
      queueSub: 'Retries · Integración',
      cacheTag: 'CAPA EN MEMORIA',
      cacheTitle: 'Cache & Locks',
      cacheSub: 'Sesiones · Baja latencia',
      dbTag: 'PERSISTENCIA ACID',
      dbTitle: 'SQL Relacional',
      dbSub: 'Integridad · Reportes',
    },
    bento: {
      eyebrow: 'FILOSOFÍA DE ARQUITECTURA',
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
        metricBadge: 'MODULARIDAD',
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
        outputPrefix: 'Salida',
        tablistAria: 'Pasos del proceso de diseño de sistemas',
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
        ],
      },
    },
    sections: {
      experience: {
        title: 'Experiencia en producción',
        subtitle:
          'Sistemas reales operados, migrados y escalados. Expande cada etapa para revisar el contexto, los impactos y el stack.',
        show: 'Ver',
        hide: 'Ocultar',
      },
      systems: {
        title: 'Sistemas y Casos de estudio',
        subtitle:
          'Selección acotada enfocada en el problema, las decisiones de arquitectura y el resultado concreto.',
        allFilter: 'Todos',
        filterAria: 'Filtrar casos de estudio por categoría',
        problem: 'Problema',
        decisions: 'Decisiones clave',
        outcome: 'Resultado',
        readMore: 'Leer análisis completo',
        backLink: 'Volver a Sistemas y Casos de estudio',
        repoLink: 'Repositorio',
        liveLink: 'Sistema en vivo',
      },
      notes: {
        title: 'Notas de arquitectura',
        subtitle:
          'Textos breves sobre trade-offs, despliegues y patrones aplicados en sistemas reales. Sin tutoriales básicos.',
        badge: 'Sección opcional · MDX',
        readingSuffix: 'de lectura',
        backLink: 'Volver a Notas de arquitectura',
      },
      stack: {
        title: 'Stack por dominio',
        subtitle:
          'Arsenal técnico organizado por capa arquitectónica y criterio de uso en producción. Enfoca o pasa el cursor por cada capa.',
      },
      about: {
        title: 'Sobre mí y Contacto',
        subtitle: 'Forma real de trabajar, formación base y canal directo para conversar.',
        heading: 'Ingeniería con criterio de sistemas',
        portraitAlt: 'Retrato de José Felix, Backend Engineer y Software Architect',
        paragraphs: [
          'Soy egresado de Ingeniería Informática (PUCP, Perú), enfocado en diseñar y operar software que siga siendo mantenible años después de su lanzamiento. Trabajo principalmente en ecosistemas .NET, Laravel/PHP y Java, apoyado en Linux, SQL y frontends claros en Vue y React.',
          'Me interesa entender el porqué detrás de cada trade-off arquitectónico antes que perseguir modas. Fuera de la terminal suelo estar en juegos de mesa de estrategia: igual que un sistema en producción, un buen tablero exige leer dependencias, anticipar cuellos de botella y adaptarse con criterio.',
        ],
        educationLabel: 'Formación',
        degree: 'Ingeniería Informática',
        institution: 'Pontificia Universidad Católica del Perú (PUCP)',
        period: 'Mar 2015 — Dic 2021',
        honors: 'Beca Excelencia Académica del Pronabec',
        principlesLabel: 'Principios que guían mi trabajo',
        principles: [
          'Modelar bien los datos evita la mitad de los bugs de aplicación.',
          'Estabilidad operativa primero; modernizar por etapas y con evidencia.',
          'Un sistema bien documentado y automatizado escala mejor que uno ingenioso.',
        ],
        directBadge: 'Contacto directo',
        ctaHeading: '¿Conversamos sobre arquitectura o tu próximo reto backend?',
        ctaDescription:
          'Si necesitas diseñar, estabilizar o evolucionar sistemas reales en producción, escríbeme directo por correo o LinkedIn.',
        sendEmail: 'Enviar correo',
        otherChannels: 'Otros canales',
      },
    },
    copyEmail: {
      copied: '¡Copiado!',
    },
    palette: {
      title: 'Paleta de navegación rápida',
      placeholder: 'Buscar sección, cambiar tema/idioma, copiar correo o descargar CV...',
      empty: 'Sin coincidencias para esa búsqueda.',
      groupNav: 'Navegación',
      groupActions: 'Acciones rápidas',
      moveHint: 'mover',
      runHint: 'ejecutar',
      items: {
        home: 'Ir a Inicio',
        approach: 'Cómo diseño sistemas (Bento)',
        experience: 'Experiencia en producción',
        systems: 'Sistemas y Casos de estudio',
        notes: 'Notas de arquitectura',
        stack: 'Stack por dominio',
        contact: 'Sobre mí y Contacto',
        copyEmail: 'Copiar correo',
        copyHint: 'Tecla C',
        toggleTheme: 'Cambiar modo claro / oscuro',
        toggleLang: 'Cambiar idioma a English (EN)',
        togglePulses: 'Alternar pulsos del grid de fondo',
        openShortcuts: 'Ver todos los atajos de teclado',
        openGithub: 'Abrir GitHub',
        openLinkedin: 'Abrir LinkedIn',
        openWhatsapp: 'Escribir por WhatsApp',
        downloadCv: 'Descargar CV (PDF)',
        openV1: 'Ver versión anterior (v1)',
      },
    },
    shortcuts: {
      title: 'Atajos de teclado',
      subtitle: 'Navegación rápida sin despegar las manos del teclado.',
      closeAria: 'Cerrar modal de atajos',
      groupGlobal: 'Acciones globales',
      groupSections: 'Saltar a secciones',
      footerTip: 'Los atajos se desactivan automáticamente cuando escribes en un campo de texto.',
      items: {
        palette: 'Abrir paleta de comandos',
        help: 'Mostrar / ocultar esta guía de atajos',
        theme: 'Alternar modo oscuro y claro',
        lang: 'Cambiar idioma (ES ↔ EN)',
        copyEmail: 'Copiar correo al portapapeles',
        pulses: 'Pausar / reanudar pulsos de fondo',
        close: 'Cerrar modal o paleta activa',
        jumpSections: 'Inicio · Enfoque · Experiencia · Sistemas · Stack · Contacto',
      },
    },
    announcements: {
      darkEnabled: 'Modo oscuro activado',
      lightEnabled: 'Modo claro activado',
      emailCopied: 'Correo copiado al portapapeles',
      pulsesPaused: 'Pulsos de fondo pausados',
      pulsesResumed: 'Pulsos de fondo activados',
    },
    footer: {
      location: 'Perú · UTC-5 · Remoto',
      stackNote: 'Astro + Tailwind CSS + MDX · GitHub Pages',
      shortcutsLabel: 'Atajos',
    },
  },
  en: {
    langName: 'English',
    switchLabel: 'ES',
    switchAria: 'Switch language to Spanish',
    meta: {
      title: 'José Felix — Backend Engineer & Software Architecture',
      description:
        'I design, evolve, and operate backend systems in .NET, Laravel, and Java. Clear domain boundaries, relational integrity, and predictable production changes.',
    },
    skipToContent: 'Skip to main content',
    nav: {
      ariaLabel: 'Main navigation',
      mobileAriaLabel: 'Mobile navigation',
      home: 'Home',
      approach: 'Approach',
      experience: 'Experience',
      systems: 'Systems',
      notes: 'Notes',
      stack: 'Stack',
      contact: 'Contact',
      navigate: 'Search',
      openMenu: 'Open navigation menu',
      themeToggleAria: 'Toggle light and dark theme',
      shortcutsAria: 'View keyboard shortcuts',
    },
    hero: {
      eyebrow: 'José Felix · Software Engineer · Systems Design & Cloud',
      availability: 'Backend & Software Architecture · Remote / Peru',
      badge: 'Backend & Architecture',
      headlineLine1: 'SYSTEMS BUILT',
      headlineLine2: 'TO ENDURE',
      subheadline:
        'I design, evolve, and operate backends in .NET, Laravel, and Java. I translate complex business rules into clear, maintainable architectures built for production.',
      primaryCta: 'Explore systems',
      secondaryCta: 'Download CV',
    },
    diagram: {
      ariaLabel:
        'Reference architecture diagram: Clients to Backend Core, branching to Cache, Async Queues, and Relational SQL',
      svgTitle:
        'Architecture flow: Clients to Backend Core, branching to Cache and Async Queues with Relational SQL',
      headerTitle: 'REFERENCE ARCHITECTURE',
      headerSub: '/ DOMAIN · CONTRACTS · PERSISTENCE',
      tagLeft: 'MODULAR',
      tagRight: 'ACID & DECOUPLED',
      labelHttp: 'REST / HTTP',
      labelEvents: 'EVENTS',
      labelCachePath: 'FAST READ PATH · CACHE / STATE',
      clientTag: 'CLIENTS',
      clientTitle: 'Web & Desktop',
      clientSub: 'Vue · React · .NET UI',
      apiTag: 'API & DOMAIN',
      apiTitle: 'Backend Core',
      apiSub: '.NET · Laravel · Java',
      queueTag: 'ASYNC WORK',
      queueTitle: 'Queues & Jobs',
      queueSub: 'Retries · Integration',
      cacheTag: 'MEMORY LAYER',
      cacheTitle: 'Cache & Locks',
      cacheSub: 'Sessions · Low latency',
      dbTag: 'ACID PERSISTENCE',
      dbTitle: 'Relational SQL',
      dbSub: 'Integrity · Reporting',
    },
    bento: {
      eyebrow: 'ARCHITECTURE PHILOSOPHY',
      statementTitle: 'Less accidental coupling. More readable systems.',
      statementBody:
        'Architecture is not about stacking trendy layers: it is about drawing explicit boundaries, protecting data integrity, and making every production release safe to ship and simple to debug.',
      focusCard: {
        tag: 'Architectural focus',
        title: 'Domain first, framework second',
        description:
          'I isolate core business rules from infrastructure details so billing, HR, and SaaS modules evolve cleanly without painful full rewrites.',
        metricLabel: 'Core principle',
        metricValue: 'Low coupling',
        metricBadge: 'MODULARITY',
      },
      environmentCard: {
        tag: 'Real-world stack',
        title: 'Multi-runtime & legacy continuity',
        description:
          'Controlled coexistence between modern services (.NET 8+, Laravel, Go) and mission-critical legacy platforms on Linux, SQL, Docker, and Azure.',
        highlights: ['.NET / C#', 'Laravel', 'Java', 'SQL', 'Linux', 'Docker'],
      },
      processCard: {
        tag: 'How I design systems',
        outputPrefix: 'Output',
        tablistAria: 'System design process steps',
        steps: [
          {
            id: 'step-01',
            pill: 'Step 01',
            code: '01',
            title: 'Data model & invariants',
            description:
              'I define critical entities, transactional consistency, and non-negotiable business rules before picking libraries or infrastructure.',
            deliverable: 'SQL model + domain boundaries',
          },
          {
            id: 'step-02',
            pill: 'Step 02',
            code: '02',
            title: 'Explicit contracts & decoupling',
            description:
              'I design clear interfaces between APIs, domain logic, and clients (Vue, React, or Desktop) to prevent regressions and hidden coupling.',
            deliverable: 'API contracts + isolated modules',
          },
          {
            id: 'step-03',
            pill: 'Step 03',
            code: '03',
            title: 'Zero-disruption evolution',
            description:
              'When touching legacy systems, I favor incremental changes and controlled interoperability to safeguard day-to-day operations.',
            deliverable: 'Safe incremental migration',
          },
          {
            id: 'step-04',
            pill: 'Step 04',
            code: '04',
            title: 'Reproducible operations',
            description:
              'I standardize Linux and Docker environments and document key technical decisions so any teammate can run and maintain the system.',
            deliverable: 'Reproducible setup + ADRs',
          },
        ],
      },
    },
    sections: {
      experience: {
        title: 'Production experience',
        subtitle:
          'Real systems operated, evolved, and maintained. Expand any stage to inspect technical context, impact, and stack.',
        show: 'Show',
        hide: 'Hide',
      },
      systems: {
        title: 'Systems & Case studies',
        subtitle:
          'A focused selection framed around the problem, architectural trade-offs, and tangible outcome.',
        allFilter: 'All',
        filterAria: 'Filter case studies by category',
        problem: 'Problem',
        decisions: 'Key decisions',
        outcome: 'Outcome',
        readMore: 'Read full analysis',
        backLink: 'Back to Systems & Case studies',
        repoLink: 'Repository',
        liveLink: 'Live system',
      },
      notes: {
        title: 'Architecture notes',
        subtitle:
          'Short field notes on trade-offs, safe deployments, and patterns applied in real systems. No basic tutorials.',
        badge: 'Optional · MDX',
        readingSuffix: 'read',
        backLink: 'Back to Architecture notes',
      },
      stack: {
        title: 'Stack by domain',
        subtitle:
          'Technical toolkit organized by architectural layer and production role. Hover or focus any layer to inspect in high contrast.',
      },
      about: {
        title: 'About & Contact',
        subtitle: 'How I work, academic background, and a direct line to start a conversation.',
        heading: 'Systems-minded engineering',
        portraitAlt: 'Portrait of José Felix, Backend Engineer and Software Architect',
        paragraphs: [
          'I hold a Computer Engineering degree from PUCP (Peru) and focus on designing and operating software that stays maintainable years after launch. My core work spans .NET, Laravel/PHP, and Java ecosystems, backed by Linux, SQL, and clean frontends in Vue and React.',
          'I care deeply about the why behind every architectural trade-off rather than chasing hype. Away from the terminal, you will find me playing strategy board games—much like production systems, a good board rewards reading dependencies, anticipating bottlenecks, and adapting deliberately.',
        ],
        educationLabel: 'Education',
        degree: 'B.Sc. in Computer Engineering',
        institution: 'Pontificia Universidad Católica del Perú (PUCP)',
        period: 'Mar 2015 — Dec 2021',
        honors: 'Pronabec Academic Excellence Scholarship',
        principlesLabel: 'Engineering principles',
        principles: [
          'Solid data modeling prevents half of all application bugs.',
          'Operational stability first; modernize incrementally with evidence.',
          'Well-documented, automated systems outlast clever ones.',
        ],
        directBadge: 'Direct contact',
        ctaHeading: 'Let’s talk architecture or your next backend challenge.',
        ctaDescription:
          'If you need someone to design, stabilize, or evolve real production systems, reach out directly via email or LinkedIn.',
        sendEmail: 'Send email',
        otherChannels: 'Other channels',
      },
    },
    copyEmail: {
      copied: 'Copied!',
    },
    palette: {
      title: 'Quick navigation palette',
      placeholder: 'Jump to section, switch theme/language, copy email, or download CV...',
      empty: 'No matching commands found.',
      groupNav: 'Navigation',
      groupActions: 'Quick actions',
      moveHint: 'navigate',
      runHint: 'select',
      items: {
        home: 'Go to Home',
        approach: 'How I design systems (Bento)',
        experience: 'Production experience',
        systems: 'Systems & Case studies',
        notes: 'Architecture notes',
        stack: 'Stack by domain',
        contact: 'About & Contact',
        copyEmail: 'Copy email',
        copyHint: 'Key C',
        toggleTheme: 'Toggle dark / light mode',
        toggleLang: 'Switch language to Español (ES)',
        togglePulses: 'Toggle background grid pulses',
        openShortcuts: 'View all keyboard shortcuts',
        openGithub: 'Open GitHub',
        openLinkedin: 'Open LinkedIn',
        openWhatsapp: 'Message on WhatsApp',
        downloadCv: 'Download CV (PDF)',
        openV1: 'View previous version (v1)',
      },
    },
    shortcuts: {
      title: 'Keyboard shortcuts',
      subtitle: 'Navigate fast without leaving the keyboard.',
      closeAria: 'Close keyboard shortcuts modal',
      groupGlobal: 'Global actions',
      groupSections: 'Jump to sections',
      footerTip: 'Shortcuts are automatically disabled while typing inside any input.',
      items: {
        palette: 'Open command palette',
        help: 'Show / hide this shortcuts guide',
        theme: 'Toggle dark and light theme',
        lang: 'Switch language (ES ↔ EN)',
        copyEmail: 'Copy email to clipboard',
        pulses: 'Pause / resume background pulses',
        close: 'Close active modal or palette',
        jumpSections: 'Home · Approach · Experience · Systems · Stack · Contact',
      },
    },
    announcements: {
      darkEnabled: 'Dark mode enabled',
      lightEnabled: 'Light mode enabled',
      emailCopied: 'Email copied to clipboard',
      pulsesPaused: 'Background pulses paused',
      pulsesResumed: 'Background pulses resumed',
    },
    footer: {
      location: 'Peru · UTC-5 · Remote',
      stackNote: 'Astro + Tailwind CSS + MDX · GitHub Pages',
      shortcutsLabel: 'Shortcuts',
    },
  },
};

export function withBase(path: string): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  const clean = path.replace(/^\/+/, '');
  return `${base}/${clean}`;
}

export function getLocalePrefix(locale: Locale): string {
  return `${V2_BASE}/${locale}`;
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === 'es' ? 'en' : 'es';
}

