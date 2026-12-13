import type { Locale } from '@/i18n/ui';

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  scale: string;
  context: string;
  impacts: {
    category: string;
    highlight?: boolean;
    detail: string;
  }[];
  stack: string[];
}

const experienceByLocale: Record<Locale, ExperienceItem[]> = {
  es: [
    {
      company: 'Real Systems',
      role: 'Analista Programador (Web & Desktop)',
      period: 'May 2025 — Presente',
      location: 'Perú',
      scale: 'Facturación · Multi-runtime · Azure / Docker',
      context:
        'Operación, evolución e interoperabilidad sobre plataformas de facturación y aplicaciones corporativas donde coexisten servicios modernos y sistemas legacy.',
      impacts: [
        {
          category: 'Arquitectura',
          highlight: true,
          detail:
            'Evolución de aplicaciones web y desktop sobre .NET Framework 4.7.2, .NET Core 3.1 y .NET 8+, manteniendo contratos estables entre generaciones del runtime.',
        },
        {
          category: 'Operación',
          detail:
            'Diagnóstico técnico y continuidad operativa en sistemas críticos de facturación y servicios heredados en PHP (5.6 / 7.1) y Java (8 / 11).',
        },
        {
          category: 'Migración',
          detail:
            'Interoperabilidad controlada con módulos legacy en VB6 conviviendo con infraestructura respaldada en SQL, Docker y Azure.',
        },
      ],
      stack: ['C#', '.NET 8+', '.NET Framework', 'PHP', 'Java', 'VB6', 'Azure', 'Docker', 'SQL'],
    },
    {
      company: 'Aira',
      role: 'Desarrollador Full Stack',
      period: 'Ago 2021 — Dic 2024',
      location: 'Remoto · SaaS RR. HH.',
      scale: 'Plataforma SaaS · 3+ años en producción',
      context:
        'Diseño y mantenimiento evolutivo de módulos centrales en plataformas SaaS de recursos humanos.',
      impacts: [
        {
          category: 'Arquitectura',
          highlight: true,
          detail:
            'Modelado e implementación de módulos de dominio en Laravel (PHP), SQL y Vue.js, separando lógica de negocio de la capa de presentación.',
        },
        {
          category: 'Operación',
          detail:
            'Coordinación técnica del alcance y distribución de historias de usuario, alineando contratos entre backend y frontend antes de implementar.',
        },
        {
          category: 'Escala',
          highlight: true,
          detail:
            'Documentación de arquitectura y decisiones de sistema para reducir deuda de conocimiento y acelerar el mantenimiento en equipo.',
        },
      ],
      stack: ['Laravel', 'PHP', 'Vue.js', 'Node.js', 'JavaScript', 'SQL', 'Sass'],
    },
    {
      company: 'Phuyu Soft',
      role: 'Desarrollador Full Stack',
      period: 'Ene 2021 — Mar 2021',
      location: 'Perú',
      scale: 'Sistemas POS · Despliegue On-Premise',
      context:
        'Despliegue en sitio y evolución de módulos comerciales sobre sistemas Punto de Venta.',
      impacts: [
        {
          category: 'Operación',
          detail:
            'Instalación, configuración y estabilización de sistemas Punto de Venta en CodeIgniter (PHP) y SQL directamente en infraestructura de clientes.',
        },
        {
          category: 'Arquitectura',
          highlight: true,
          detail:
            'Diseño de consultas y módulos de reportería de ventas para control diario del negocio.',
        },
      ],
      stack: ['PHP', 'CodeIgniter', 'JavaScript', 'SQL', 'CSS'],
    },
    {
      company: 'Pontificia Universidad Católica del Perú (PUCP)',
      role: 'Practicante Pre-profesional',
      period: 'Oct 2019 — Jul 2020',
      location: 'Lima, Perú',
      scale: 'Servidores internos · Automatización Linux',
      context:
        'Administración de servidores internos y modernización de flujos operativos para la gestión universitaria de eventos.',
      impacts: [
        {
          category: 'Operación',
          detail:
            'Automatización de procesos operativos repetitivos con Bash y mantenimiento de servidores Linux y herramientas internas.',
        },
        {
          category: 'Migración',
          detail:
            'Actualización del sistema web interno de reserva de ambientes universitarios mejorando su estabilidad.',
        },
      ],
      stack: ['PHP', 'Bash', 'Linux', 'SQL', 'JavaScript'],
    },
  ],
  en: [
    {
      company: 'Real Systems',
      role: 'Software Analyst & Engineer (Web & Desktop)',
      period: 'May 2025 — Present',
      location: 'Peru',
      scale: 'Billing · Multi-runtime · Azure / Docker',
      context:
        'Operations, evolution, and interoperability across enterprise billing platforms where modern services coexist with legacy systems.',
      impacts: [
        {
          category: 'Architecture',
          highlight: true,
          detail:
            'Evolved web and desktop applications across .NET Framework 4.7.2, .NET Core 3.1, and .NET 8+, keeping contracts consistent across runtime generations.',
        },
        {
          category: 'Operations',
          detail:
            'Maintained operational continuity, root-cause diagnostics, and incident resolution across billing engines and legacy PHP (5.6 / 7.1) and Java (8 / 11) services.',
        },
        {
          category: 'Migration',
          detail:
            'Enabled controlled interoperability with legacy VB6 modules alongside modern SQL, Docker, and Azure workloads.',
        },
      ],
      stack: ['C#', '.NET 8+', '.NET Framework', 'PHP', 'Java', 'VB6', 'Azure', 'Docker', 'SQL'],
    },
    {
      company: 'Aira',
      role: 'Full Stack Software Engineer',
      period: 'Aug 2021 — Dec 2024',
      location: 'Remote · HR SaaS',
      scale: 'SaaS Platform · 3+ yrs in production',
      context:
        'Core domain design and ongoing evolution of HR SaaS modules used by recruiting teams.',
      impacts: [
        {
          category: 'Architecture',
          highlight: true,
          detail:
            'Modeled and built core HR domain modules with Laravel (PHP), SQL, and Vue.js, keeping business logic decoupled from the presentation layer.',
        },
        {
          category: 'Operations',
          detail:
            'Coordinated technical scope and user stories across the team, aligning backend and frontend contracts prior to delivery.',
        },
        {
          category: 'Scale',
          highlight: true,
          detail:
            'Authored system and architecture documentation to reduce tribal knowledge and speed up long-term maintenance.',
        },
      ],
      stack: ['Laravel', 'PHP', 'Vue.js', 'Node.js', 'JavaScript', 'SQL', 'Sass'],
    },
    {
      company: 'Phuyu Soft',
      role: 'Full Stack Developer',
      period: 'Jan 2021 — Mar 2021',
      location: 'Peru',
      scale: 'POS Systems · On-Premise Rollout',
      context:
        'On-site deployment and reporting modules for Point of Sale commercial software.',
      impacts: [
        {
          category: 'Operations',
          detail:
            'Installed, configured, and stabilized CodeIgniter (PHP) and SQL Point of Sale systems directly on client infrastructure.',
        },
        {
          category: 'Architecture',
          highlight: true,
          detail:
            'Designed SQL queries and sales reporting modules delivering daily operational visibility.',
        },
      ],
      stack: ['PHP', 'CodeIgniter', 'JavaScript', 'SQL', 'CSS'],
    },
    {
      company: 'Pontificia Universidad Católica del Perú (PUCP)',
      role: 'Software Engineering Intern',
      period: 'Oct 2019 — Jul 2020',
      location: 'Lima, Peru',
      scale: 'Internal Servers · Linux Automation',
      context:
        'Internal server administration and operational automation for university event management.',
      impacts: [
        {
          category: 'Operations',
          detail:
            'Automated repetitive operational workflows with Bash scripts and maintained internal Linux servers and office tooling.',
        },
        {
          category: 'Migration',
          detail:
            'Modernized and stabilized the internal web platform for university venue reservations.',
        },
      ],
      stack: ['PHP', 'Bash', 'Linux', 'SQL', 'JavaScript'],
    },
  ],
};

export function getExperience(locale: Locale): ExperienceItem[] {
  return experienceByLocale[locale];
}
