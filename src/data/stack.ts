import type { Locale } from '@/i18n/ui';

export interface StackItem {
  name: string;
  usage: string;
}

export interface StackLayer {
  id: string;
  index: string;
  domain: string;
  summary: string;
  items: StackItem[];
}

const stackByLocale: Record<Locale, StackLayer[]> = {
  es: [
    {
      id: 'backend',
      index: 'L1',
      domain: 'Backend & APIs',
      summary:
        'Ecosistemas empresariales y SaaS orientados a reglas de negocio complejas, interoperabilidad y mantenibilidad.',
      items: [
        {
          name: 'C# / .NET (8+, Core & Framework)',
          usage: 'Servicios web, aplicaciones desktop y evolución de sistemas de facturación',
        },
        {
          name: 'PHP / Phalcon & Laravel',
          usage: 'Motores de reservas, integraciones de pagos/OTA, SaaS y sistemas legacy',
        },
        {
          name: 'Java (8 / 11)',
          usage: 'Mantenimiento evolutivo y estabilidad operativa en servicios empresariales',
        },
        {
          name: 'Go & Node.js (TypeScript)',
          usage: 'Herramientas CLI, intérpretes, servicios ligeros y backends tipados',
        },
      ],
    },
    {
      id: 'infra-data',
      index: 'L2',
      domain: 'Infraestructura & Datos',
      summary:
        'Bases relacionales consistentes, dominio de terminal Linux y entornos reproducibles para operar con previsibilidad.',
      items: [
        {
          name: 'SQL (MySQL / SQL Server / PostgreSQL)',
          usage: 'Modelado relacional, consultas de negocio, integridad y reportes operativos',
        },
        {
          name: 'Linux & Bash Scripting',
          usage: 'Administración de servidores, automatización local y tooling CLI (VLampp)',
        },
        {
          name: 'Docker',
          usage: 'Aislamiento de runtimes múltiples y consistencia entre desarrollo y despliegue',
        },
        {
          name: 'Microsoft Azure',
          usage: 'Operación y despliegue de servicios empresariales en la nube',
        },
      ],
    },
    {
      id: 'frontend',
      index: 'L3',
      domain: 'Frontend & Producto',
      summary:
        'Interfaces limpias y tipadas que consumen contratos claros sin sobrecargar el navegador.',
      items: [
        {
          name: 'Vue.js (Vue 3)',
          usage: 'Interfaces reactivas en producción para plataformas SaaS y paneles de gestión',
        },
        {
          name: 'TypeScript & JavaScript',
          usage: 'Tipado estricto, lógica compleja en cliente y contratos compartidos',
        },
        {
          name: 'React & Astro',
          usage: 'Aplicaciones interactivas, componentes reutilizables y sitios estáticos rápidos',
        },
        {
          name: 'Tailwind CSS & Sass',
          usage: 'Sistemas de diseño basados en tokens y estilos mantenibles',
        },
      ],
    },
  ],
  en: [
    {
      id: 'backend',
      index: 'L1',
      domain: 'Backend & APIs',
      summary:
        'Enterprise and SaaS backends designed for complex business rules, interoperability, and long-term maintainability.',
      items: [
        {
          name: 'C# / .NET (8+, Core & Framework)',
          usage: 'Web services, desktop apps, and enterprise billing platforms',
        },
        {
          name: 'PHP / Phalcon & Laravel',
          usage: 'Booking engines, payment & OTA integrations, SaaS APIs, and legacy stewardship',
        },
        {
          name: 'Java (8 / 11)',
          usage: 'Evolutionary maintenance and operational stability in enterprise backends',
        },
        {
          name: 'Go & Node.js (TypeScript)',
          usage: 'CLI utilities, interpreters, lightweight services, and strictly typed APIs',
        },
      ],
    },
    {
      id: 'infra-data',
      index: 'L2',
      domain: 'Infrastructure & Data',
      summary:
        'Consistent relational schemas, strong Linux terminal fluency, and reproducible runtime environments.',
      items: [
        {
          name: 'SQL (MySQL / SQL Server / PostgreSQL)',
          usage: 'Relational modeling, business queries, data integrity, and operational reporting',
        },
        {
          name: 'Linux & Bash Scripting',
          usage: 'Server administration, workflow automation, and local CLI tooling (VLampp)',
        },
        {
          name: 'Docker',
          usage: 'Multi-runtime isolation and parity across development and deployment',
        },
        {
          name: 'Microsoft Azure',
          usage: 'Cloud operations and hosting for enterprise workloads',
        },
      ],
    },
    {
      id: 'frontend',
      index: 'L3',
      domain: 'Frontend & Product',
      summary:
        'Fast, typed interfaces wired to explicit API contracts without unnecessary browser bloat.',
      items: [
        {
          name: 'Vue.js (Vue 3)',
          usage: 'Production reactive interfaces for SaaS applications and management consoles',
        },
        {
          name: 'TypeScript & JavaScript',
          usage: 'Strict typing, complex client state, and shared API contracts',
        },
        {
          name: 'React & Astro',
          usage: 'Interactive web apps, reusable components, and zero-JS static sites',
        },
        {
          name: 'Tailwind CSS & Sass',
          usage: 'Token-driven design systems and maintainable styling',
        },
      ],
    },
  ],
};

export function getStackByDomain(locale: Locale): StackLayer[] {
  return stackByLocale[locale];
}
