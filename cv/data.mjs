/** The CV owns its own prose. It reads as a CV — dense, formal, exhaustive — while the
 *  site says the same things in its own voice. Sharing the strings made both read like
 *  the CV, so they are kept separate on purpose. Changing a job means editing here and
 *  in src/utils/experience.ts. */

export const contact = {
  name: "Renzo Luis Battaglino",
  emails: ["renzo@battaglino.dev", "renzo.luis.battaglino@gmail.com"],
  site: "battaglino.dev",
  linkedin: "linkedin.com/in/renzobxt",
  github: "github.com/Naghell",
  x: "x.com/ren_tsx",
};

export const cv = {
  en: {
    title: "Full Stack Developer",
    location: "Córdoba, Argentina",
    summary:
      "Full Stack Developer specialized in TypeScript, with end-to-end experience across web products and fintech. Creator of Habita, a SaaS for real estate agencies in production with around 100 users. Previously spent a year and a half at Lannis building a tax settlement and e-invoicing platform. Product-minded profile: feature design, PRD writing and technical ownership of projects.",
    experience: [
      {
        position: "Creator and Full Stack Developer",
        company: "Habita",
        period: "August 2026 – Present",
        blurb:
          "Own product (habita.ar): multi-tenant SaaS for Argentine real estate agencies, in production with around 100 users.",
        bullets: [
          "Designed and built the whole product: contracts with automatic index adjustment (ICL, IPC, UVA, CER), rent collection, owner settlements with itemized commission, daily cash book and condominium management",
          "Owner and tenant portals, a public site per agency, WhatsApp notifications and portfolio import from eSecure and spreadsheets",
          "One business core behind the HTTP API and an MCP server, so the backoffice can be operated from an AI assistant under each user's permissions",
          "Bun monorepo with Next.js and Hono, tenant isolation through PostgreSQL row-level security, automated tests and continuous deployment with GitHub Actions and Docker on a VPS",
        ],
      },
      {
        position: "Full Stack Developer",
        company: "Lannis",
        period: "June 2025 – January 2027",
        blurb:
          "Fintech platform for tax settlement and electronic invoicing in Argentina, built as a Next.js + Node.js monorepo on Prisma and PostgreSQL.",
        bullets: [
          "Broad hands-on experience with ARCA, Argentina's national tax authority: both at the operational level, covering the fiscal procedures taxpayers go through, and across its web services",
          "Technical lead of the Clover (POS) integration: OAuth 2.0 connection flow, synchronization of orders, line items and payments, and the monthly sales ledger that feeds the tax-return engine",
          "Built the monthly turnover-tax (IIBB) settlement engine for local and Convenio Multilateral taxpayers: taxable base by document type, credit notes, USD to ARS conversion, advance payments, carry-forward balances and special regimes, covered by an E2E test suite",
          "Electronic invoicing through ARCA's official web services (SOAP API): issuing, credit and debit notes, document rules engine, VAT breakdown by rate, export invoices and CAE error handling",
          "Fiscal data ingestion pipelines: headless workers running queue-backed idempotent jobs with retries, backoff and cancellation handling, plus CSV/PDF parsing, normalization and document storage",
          "Automatic invoicing of Mercado Libre and Mercado Pago sales, and plan billing in pesos through Mercado Pago and Rebill alongside Stripe",
          "Built the payroll service for companies (MVP) and automatic accounting for corporations",
          "Extended the customer-facing MCP server: querying obligations and documents, and approving tax returns from an AI assistant",
          "Fiscal permissions and delegations module: monthly and weekly cron jobs for provisioning and cleanup, data model linking companies and their administrators and the PRD for the full flow",
          "Data modeling with Prisma over PostgreSQL, technical planning and PRD writing, and roadmap management in Linear",
        ],
      },
      {
        position: "Full Stack Developer",
        company: "Edison",
        period: "July 2023 – July 2025",
        blurb: "Argentine edtech startup running short-format courses taught by industry leaders.",
        bullets: [
          "Migrated course landing pages, a marketplace and a checkout system from no-code tools to full-code applications with React/Vite, later moved to Next.js",
          "Integrated payment providers: Stripe, Mercado Pago (Checkout API with installments) and dLocal",
          "Built the first internal API with NestJS and MariaDB on AWS RDS, including a centralized response service (error handling, pagination, per-model filtering)",
          "Built a dynamic Prisma module that auto-generates CRUD operations across models with configurable per-model filters",
          "AWS infrastructure: hosting, RDS, Lambda serverless functions and CI/CD pipelines with CodePipeline and CodeBuild",
        ],
      },
    ],

    sections: {
      summary: "Summary",
      experience: "Work Experience",
      projects: "Projects",
      skills: "Technical Skills",
      education: "Education",
      languages: "Languages",
    },
    projects: [
      {
        name: "Barrito — barrito.battaglino.dev (in production)",
        note: "Own non-profit project with around 50 daily users: a map where neighbors in Ombú and Escobar (Córdoba) report local issues, designed for older people on mobile. Four-step reporting with photo and location, Waze-style confirmation votes, and delegate and admin roles for moderation. Go API (net/http, pgx, sqlc), Next.js, MapLibre, PostgreSQL, S3-compatible photo storage with EXIF stripping and SafeSearch screening, deployed with Docker Compose and GitHub Actions.",
      },
      {
        name: "Comunidad Reborn — comunidadreborn.net",
        note: "Website for a gaming community: Steam OpenID login, live server status and a storefront wired to Tebex. Next.js and Supabase.",
      },
    ],
    skills: [
      ["Languages", "TypeScript, JavaScript, Go, SQL, HTML, CSS, Lua, Java"],
      ["Frontend", "React, Next.js, Astro, Redux / RTK, Tailwind CSS, SCSS"],
      ["Backend", "Node.js, Bun, NestJS, Fastify, Hono, Express, REST APIs, MCP"],
      ["Data", "PostgreSQL, MySQL / MariaDB, Redis, Prisma, Sequelize"],
      ["Infrastructure", "Docker, CI/CD, GitHub Actions, AWS (RDS, Lambda, CodePipeline), Google Cloud"],
      ["Integrations", "ARCA web services (SOAP), Clover, Mercado Libre, WhatsApp Cloud API, Stripe, Mercado Pago, Rebill, dLocal, Clerk"],
      ["Testing", "Unit, integration and E2E (Playwright)"],
      ["Analytics and messaging", "Amplitude, Hotjar, Microsoft Clarity, Mixpanel, MailerLite, Botmaker, Meta API"],
      ["Automation and tooling", "n8n, Make, Zapier, Airtable, Linear, Figma"],
    ],
    education: [
      "Systems Engineering — Universidad Tecnológica Nacional, FRC. 2020–2022 (two years completed).",
      "Full Stack Web Developer — SoyHenry Bootcamp. 700 hours of coursework and practice, 2023.",
    ],
    languages: "Spanish (native) · English (B2)",
  },
  es: {
    title: "Desarrollador Full Stack | Full Stack Developer",
    location: "Córdoba, Argentina",
    summary:
      "Desarrollador Full Stack especializado en TypeScript, con experiencia end-to-end en productos web y fintech. Creador de Habita, un SaaS para inmobiliarias en producción con unos 100 usuarios. Antes, un año y medio en Lannis construyendo una plataforma de liquidación de impuestos y facturación electrónica. Perfil orientado a producto: diseño de features, redacción de PRDs y liderazgo técnico de proyectos.",
    experience: [
      {
        position: "Creador y desarrollador Full Stack",
        company: "Habita",
        period: "Agosto 2026 – Actualidad",
        blurb:
          "Producto propio (habita.ar): SaaS multi-tenant para inmobiliarias argentinas, en producción con unos 100 usuarios.",
        bullets: [
          "Diseño y desarrollo del producto completo: contratos con ajuste automático por índice (ICL, IPC, UVA, CER), cobranzas, liquidaciones al propietario con comisión ítem por ítem, caja diaria y administración de consorcios",
          "Portales de propietario e inquilino, sitio público por inmobiliaria, avisos por WhatsApp e importación de cartera desde eSecure y planillas",
          "Un solo core de negocio detrás de la API HTTP y de un servidor MCP, que permite operar el backoffice desde un asistente de IA con los permisos de cada usuario",
          "Monorepo Bun con Next.js y Hono, aislamiento entre inmobiliarias con row-level security en PostgreSQL, tests automatizados y deploy continuo con GitHub Actions y Docker sobre VPS",
        ],
      },
      {
        position: "Desarrollador Full Stack",
        company: "Lannis",
        period: "Junio 2025 – Enero 2027",
        blurb:
          "Plataforma fintech de liquidación de impuestos y facturación electrónica en Argentina, construida como un monorepo Next.js + Node.js sobre Prisma y PostgreSQL.",
        bullets: [
          "Amplia experiencia con ARCA, tanto a nivel operativo, abarcando los trámites fiscales que atraviesan los contribuyentes, como a nivel de sus web services",
          "Lead técnico de la integración con Clover (POS): flujo de conexión OAuth 2.0, sincronización de órdenes, ítems y pagos, y el libro de ventas mensual que alimenta el motor de declaraciones juradas",
          "Desarrollo del motor de liquidación mensual de IIBB para contribuyentes locales y de Convenio Multilateral: base imponible por tipo de comprobante, notas de crédito, conversión de USD a ARS, pagos a cuenta, traslado de saldo a favor y regímenes especiales, cubierto con una suite de tests E2E",
          "Facturación electrónica sobre los web services oficiales de ARCA (API SOAP): emisión, notas de crédito y débito, motor de reglas de comprobantes, desglose de IVA por alícuota, facturas de exportación y manejo de errores de CAE",
          "Pipelines de ingesta de datos fiscales: workers headless que ejecutan jobs idempotentes sobre colas con reintentos, backoff y manejo de cancelación, más parseo de CSV/PDF, normalización y almacenamiento de documentos",
          "Facturación automática de ventas de Mercado Libre y Mercado Pago, y cobro de planes en pesos con Mercado Pago y Rebill, en paralelo a Stripe",
          "Desarrollo del servicio de liquidación de sueldos para empresas (MVP) y de la contabilidad automática para sociedades",
          "Ampliación del servidor MCP para clientes: consulta de obligaciones y documentos, y aprobación de declaraciones juradas desde un asistente de IA",
          "Módulo de permisos y delegaciones fiscales: crons mensuales y semanales de aprovisionamiento y limpieza, modelo de datos de empresas y sus administradores y el PRD del flujo completo",
          "Modelado de datos con Prisma sobre PostgreSQL, planificación técnica, redacción de PRDs y gestión del roadmap en Linear",
        ],
      },
      {
        position: "Desarrollador Full Stack",
        company: "Edison",
        period: "Julio 2023 – Julio 2025",
        blurb: "Startup argentina de edtech que dicta cursos de formato corto con referentes de la industria.",
        bullets: [
          "Migración de landings de cursos, un marketplace y un sistema de checkout desde herramientas no-code a aplicaciones full-code con React/Vite, luego migrado a Next.js",
          "Integración de pasarelas de pago: Stripe, Mercado Pago (Checkout API con pagos en cuotas) y dLocal",
          "Desarrollo de la primera API interna con NestJS y MariaDB en AWS RDS, incluyendo un servicio centralizado de respuestas (manejo de errores, paginación y filtros por modelo)",
          "Desarrollo de un módulo dinámico sobre Prisma que autogenera operaciones CRUD para todos los modelos con filtros configurables por modelo",
          "Infraestructura en AWS: hosting, RDS, funciones serverless con Lambda y pipelines de CI/CD con CodePipeline y CodeBuild",
        ],
      },
    ],

    sections: {
      summary: "Perfil profesional",
      experience: "Experiencia laboral",
      projects: "Proyectos",
      skills: "Habilidades técnicas",
      education: "Educación",
      languages: "Idiomas",
    },
    projects: [
      {
        name: "Barrito — barrito.battaglino.dev (en producción)",
        note: "Proyecto propio sin fines de lucro, con unos 50 usuarios por día: mapa para que los vecinos de Ombú y Escobar (Córdoba) avisen problemas del barrio, pensado para gente mayor desde el celular. Reporte en cuatro pasos con foto y ubicación, votos de confirmación estilo Waze, y roles de delegado y administrador para moderar. API en Go (net/http, pgx, sqlc), Next.js, MapLibre, PostgreSQL, fotos en almacenamiento S3 sin EXIF y filtradas con SafeSearch, desplegado con Docker Compose y GitHub Actions.",
      },
      {
        name: "Comunidad Reborn — comunidadreborn.net",
        note: "Sitio de una comunidad gamer: login con Steam OpenID, estado de los servidores en vivo y tienda conectada a Tebex. Next.js y Supabase.",
      },
    ],
    skills: [
      ["Lenguajes", "TypeScript, JavaScript, Go, SQL, HTML, CSS, Lua, Java"],
      ["Frontend", "React, Next.js, Astro, Redux / RTK, Tailwind CSS, SCSS"],
      ["Backend", "Node.js, Bun, NestJS, Fastify, Hono, Express, REST APIs, MCP"],
      ["Datos", "PostgreSQL, MySQL / MariaDB, Redis, Prisma, Sequelize"],
      ["Infraestructura", "Docker, CI/CD, GitHub Actions, AWS (RDS, Lambda, CodePipeline), Google Cloud"],
      ["Integraciones", "Web services de ARCA (SOAP), Clover, Mercado Libre, WhatsApp Cloud API, Stripe, Mercado Pago, Rebill, dLocal, Clerk"],
      ["Testing", "Unitario, integración y E2E (Playwright)"],
      ["Analítica y mensajería", "Amplitude, Hotjar, Microsoft Clarity, Mixpanel, MailerLite, Botmaker, Meta API"],
      ["Automatización y herramientas", "n8n, Make, Zapier, Airtable, Linear, Figma"],
    ],
    education: [
      "Ingeniería en Sistemas — Universidad Tecnológica Nacional, FRC. 2020–2022 (dos años cursados).",
      "Desarrollador Web Full Stack — Bootcamp SoyHenry. 700 horas de cursada y práctica, 2023.",
    ],
    languages: "Español (nativo) · Inglés (B2)",
  },
};
