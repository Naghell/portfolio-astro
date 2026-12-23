import type { Lang } from "../i18n/ui";
import type { Tech } from "./tech";

export interface Project {
  title: string;
  url: string;
  description: string;
  /** Bold lead, then the rest of the sentence. */
  points: [string, string][];
  technologies: Tech[];
}

type Name = "habita" | "barrito" | "reborn";
type Copy = Pick<Project, "description" | "points">;

const base: Record<Name, Omit<Project, keyof Copy> & Record<Lang, Copy>> = {
  habita: {
    title: "Habita",
    url: "https://habita.ar",
    technologies: ["Next.js", "TypeScript", "Bun", "Hono", "PostgreSQL", "Docker"],
    en: {
      description: "Software for Argentine real estate agencies. In production, with around 100 users.",
      points: [
        ["Contracts", "that adjust by ICL, IPC, UVA or CER."],
        ["Rent collection, cash book and settlements", "with itemized commission."],
        ["Portals", "for owners and tenants, and WhatsApp notifications."],
        ["An MCP server", "to run the back office from an AI assistant."],
      ],
    },
    es: {
      description: "Software para inmobiliarias argentinas. En producción, con unos 100 usuarios.",
      points: [
        ["Contratos", "que ajustan por ICL, IPC, UVA o CER."],
        ["Cobranzas, caja y liquidaciones", "con comisión ítem por ítem."],
        ["Portales", "de propietario e inquilino, y avisos por WhatsApp."],
        ["Servidor MCP", "para operar el backoffice desde un asistente de IA."],
      ],
    },
  },
  barrito: {
    title: "Barrito",
    url: "https://barrito.battaglino.dev",
    technologies: ["Go", "Next.js", "PostgreSQL", "Docker"],
    en: {
      description:
        "A map where neighbors in Ombú and Escobar, in Córdoba, report problems on their streets. Non-profit, with around 50 users a day.",
      points: [
        ["Four-step reports,", "with a photo and a location. Designed for older people."],
        ["Waze-style votes", "to confirm whether the problem is still there."],
        ["Photos stripped of EXIF", "and screened by SafeSearch."],
      ],
    },
    es: {
      description:
        "Mapa para que los vecinos de Ombú y Escobar, en Córdoba, avisen problemas del barrio. Sin fines de lucro, con unos 50 usuarios por día.",
      points: [
        ["Reporte en cuatro pasos,", "con foto y ubicación. Pensado para gente mayor."],
        ["Votos estilo Waze", "para confirmar si el problema sigue."],
        ["Fotos sin EXIF,", "filtradas con SafeSearch."],
      ],
    },
  },
  reborn: {
    title: "Comunidad Reborn",
    url: "https://comunidadreborn.net",
    technologies: ["Next.js", "Supabase"],
    en: {
      description: "Website for a gaming community: Steam login, live server status and a store connected to Tebex.",
      points: [],
    },
    es: {
      description:
        "Sitio de una comunidad gamer: login con Steam, estado de los servidores en vivo y tienda conectada a Tebex.",
      points: [],
    },
  },
};

/** Each project has its own layout on the page, so they are picked by name rather than looped. */
export function project(name: Name, lang: Lang): Project {
  const { en, es, ...rest } = base[name];
  return { ...rest, ...(lang === "es" ? es : en) };
}
