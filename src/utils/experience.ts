import type { Lang } from "../i18n/ui";
import type { Tech } from "./tech";

export interface Job {
  company: string;
  logo: string;
  url: string;
  position: string;
  period: string;
  description: string;
  /** Bold lead, then the detail. */
  points: [string, string][];
  technologies: Tech[];
}

const habita = {
  company: "Habita",
  logo: "/experience/habita.svg",
  url: "https://habita.ar",
  technologies: [
    "Next.js", "React", "TypeScript", "Bun", "Hono", "Prisma", "PostgreSQL", "MCP", "Docker", "GitHub Actions", "Tailwind",
  ],
} satisfies Partial<Job>;

const lannis = {
  company: "Lannis",
  logo: "/experience/lannis.svg",
  url: "https://lannis.app",
  technologies: [
    "Next.js", "React", "TypeScript", "Node.js", "Prisma", "PostgreSQL", "Redis", "Docker", "GitHub Actions", "Stripe", "Clerk", "Tailwind",
  ],
} satisfies Partial<Job>;

const edison = {
  company: "Edison",
  logo: "/experience/edison.avif",
  url: "https://somosedison.com",
  technologies: [
    "Next.js", "React", "Redux/RTK", "NestJS", "Prisma", "MariaDB", "Mercado Pago", "Stripe", "AWS", "Tailwind",
  ],
} satisfies Partial<Job>;

const en: Job[] = [
  {
    ...habita,
    position: "Creator and Full Stack Developer",
    period: "August 2026 – Present",
    description: "My own product: software for Argentine real estate agencies, in production with around 100 users.",
    points: [
      ["The whole product.", "Contracts with automatic index adjustment, rent collection, owner settlements, a daily cash book and condominium management."],
      ["Portals and public sites.", "Portals for owners and tenants, and a site for each agency. With WhatsApp notifications and imports from eSecure and spreadsheets."],
      ["An AI assistant can run it.", "A single core behind the HTTP API and an MCP server, under each user's permissions."],
      ["Data isolated per agency.", "Row-level security in PostgreSQL, automated tests and continuous deployment to a VPS."],
    ],
  },
  {
    ...lannis,
    position: "Full Stack Developer",
    period: "June 2025 – January 2027",
    description: "A tax settlement and electronic invoicing platform.",
    points: [
      ["Clover (POS), as technical lead.", "OAuth 2.0 connection, order and payment sync, and the monthly sales ledger."],
      ["Turnover tax (IIBB) settlement engine.", "Local and multi-jurisdiction taxpayers, covered by E2E tests."],
      ["Electronic invoicing with ARCA, the tax authority.", "Issuing, credit and debit notes, VAT by rate, exports and CAE errors."],
      ["Tax data ingestion.", "Workers and queues with retries, backoff and cancellation, plus CSV and PDF parsing."],
      ["Billing and sales.", "Automatic invoicing for Mercado Libre and Mercado Pago, and plan billing in pesos."],
      ["Product.", "Data modeling, PRDs, technical planning and the roadmap in Linear."],
    ],
  },
  {
    ...edison,
    position: "Full Stack Developer",
    period: "July 2023 – July 2025",
    description: "An edtech startup selling short, intensive courses.",
    points: [
      ["From no-code to code.", "Course landing pages, a marketplace and a checkout, first in React/Vite and later in Next.js."],
      ["Payments.", "Stripe, Mercado Pago with installments, and dLocal."],
      ["The first internal API.", "NestJS and MariaDB, with a Prisma module that generates CRUD for every model."],
      ["AWS.", "Hosting, RDS, Lambda functions and CI/CD with CodePipeline and CodeBuild."],
    ],
  },
];

const es: Job[] = [
  {
    ...habita,
    position: "Creador y Desarrollador Full Stack",
    period: "Agosto 2026 – Actualidad",
    description: "Producto propio: software para inmobiliarias argentinas, en producción con unos 100 usuarios.",
    points: [
      ["El producto completo.", "Contratos con ajuste automático por índice, cobranzas, liquidaciones al propietario, caja diaria y consorcios."],
      ["Portales y sitio público.", "Para propietarios e inquilinos, y uno por inmobiliaria. Con avisos por WhatsApp e importación desde eSecure y planillas."],
      ["Un asistente de IA puede operarlo.", "Un solo core detrás de la API HTTP y de un servidor MCP, con los permisos de cada usuario."],
      ["Datos aislados por inmobiliaria.", "Row-level security en PostgreSQL, tests automatizados y deploy continuo sobre VPS."],
    ],
  },
  {
    ...lannis,
    position: "Desarrollador Full Stack",
    period: "Junio 2025 – Enero 2027",
    description: "Plataforma de liquidación de impuestos y facturación electrónica.",
    points: [
      ["Clover (POS), como lead técnico.", "Conexión OAuth 2.0, sincronización de órdenes y pagos, y el libro de ventas mensual."],
      ["Motor de liquidación de IIBB.", "Contribuyentes locales y de Convenio Multilateral, cubierto con tests E2E."],
      ["Facturación electrónica con ARCA.", "Emisión, notas de crédito y débito, IVA por alícuota, exportación y errores de CAE."],
      ["Ingesta de datos fiscales.", "Workers y colas con reintentos, backoff y cancelación, más parseo de CSV y PDF."],
      ["Cobros y ventas.", "Facturación automática de Mercado Libre y Mercado Pago, y cobro de planes en pesos."],
      ["Producto.", "Modelado de datos, PRDs, planificación técnica y roadmap en Linear."],
    ],
  },
  {
    ...edison,
    position: "Desarrollador Full Stack",
    period: "Julio 2023 – Julio 2025",
    description: "Startup de edtech que vende cursos cortos e intensivos.",
    points: [
      ["Del no-code al código.", "Landings de cursos, un marketplace y un checkout, primero en React/Vite y después en Next.js."],
      ["Pagos.", "Stripe, Mercado Pago con cuotas y dLocal."],
      ["La primera API interna.", "NestJS y MariaDB, con un módulo sobre Prisma que genera el CRUD de todos los modelos."],
      ["AWS.", "Hosting, RDS, funciones Lambda y CI/CD con CodePipeline y CodeBuild."],
    ],
  },
];

export const workExperience = (lang: Lang): Job[] => (lang === "es" ? es : en);
