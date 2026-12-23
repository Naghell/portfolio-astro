import type { Lang } from "../i18n/ui";
import type { Tech } from "./tech";

/** Category labels are the only translated part; product names never translate. */
const groups: { en: string; es: string; items: Tech[] }[] = [
  { en: "Languages", es: "Lenguajes", items: ["TypeScript", "JavaScript", "Go", "SQL", "HTML", "CSS"] },
  { en: "Frontend", es: "Frontend", items: ["React", "Next.js", "Astro", "Redux", "Tailwind"] },
  { en: "Backend", es: "Backend", items: ["Node.js", "Bun", "NestJS", "Fastify", "Hono", "MCP"] },
  { en: "Data", es: "Datos", items: ["PostgreSQL", "MySQL/MariaDB", "Redis", "Prisma"] },
  {
    en: "Infrastructure and testing",
    es: "Infraestructura y testing",
    items: ["Docker", "GitHub Actions", "AWS", "Google Cloud", "Playwright"],
  },
  {
    en: "Integrations and tools",
    es: "Integraciones y herramientas",
    items: ["Stripe", "Mercado Pago", "n8n", "Make", "Figma", "Linear"],
  },
];

export const techStack = (lang: Lang) => groups.map((g) => ({ category: g[lang], items: g.items }));

/** The short list on the home tile. */
export const MAIN_STACK: Tech[] = ["TypeScript", "React", "Next.js", "Node.js", "NestJS", "Go", "PostgreSQL", "Docker"];
