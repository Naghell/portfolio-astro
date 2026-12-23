export const LANGS = ["en", "es"] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = "es";

/** Rest-param routes give `undefined` for the default language (`/about`)
 *  and `"en"` for the prefixed one (`/en/about`). */
export function toLang(param?: string): Lang {
  return param === "en" ? "en" : DEFAULT_LANG;
}

/** `path` is always the unprefixed path ("/", "/about").
 *  Always returns a trailing slash so hrefs, hreflang and the canonical agree —
 *  the build emits directory-style URLs, and a mismatch reads as two URLs to Google. */
export function localizePath(path: string, lang: Lang): string {
  const base = lang === DEFAULT_LANG ? path : `/${lang}${path === "/" ? "" : path}`;
  return base.endsWith("/") ? base : `${base}/`;
}

/** The same page in every language. */
export const localizedPaths = (path: string) =>
  Object.fromEntries(LANGS.map((l) => [l, localizePath(path, l)])) as Record<Lang, string>;

export const EMAIL = "renzo@battaglino.dev";

export const cvPath = (lang: Lang) =>
  lang === "es" ? "/cv/renzo-battaglino-cv-es.pdf" : "/cv/renzo-battaglino-cv.pdf";

export const SOCIAL = {
  LinkedIn: "https://linkedin.com/in/renzobxt",
  GitHub: "https://github.com/Naghell",
  X: "https://x.com/ren_tsx",
};

export const NAV = [
  { path: "/projects", key: "nav.projects" },
  { path: "/experience", key: "nav.experience" },
  { path: "/about", key: "nav.about" },
] as const;

const ui = {
  en: {
    "site.tagline": "Full Stack Developer",
    "site.role": "Software Engineer",

    "nav.main": "Main",
    "nav.about": "About me",
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.blog": "Blog",
    "nav.skip": "Skip to content",

    "menu.label": "Menu",
    "menu.open": "Open menu",
    "menu.close": "Close menu",

    "controls.language": "Language",
    "controls.theme.toDark": "Switch to dark theme",
    "controls.theme.toLight": "Switch to light theme",
    "controls.theme.dark": "Dark theme",
    "controls.theme.light": "Light theme",

    "actions.cv": "Open CV",
    "actions.email": "Email me",

    "home.heading": "Hi, I'm Renzo",
    "home.portrait": "Illustrated portrait of Renzo",
    "home.blurb": "Specialized in TypeScript, with end-to-end experience in web products and fintech.",
    "home.habita.blurb": "My own product: software for Argentine real estate agencies, in production and with around 100 users.",
    "home.habita.cta": "See how it's built",
    "home.barrito.what": "A map where neighbors in Ombú and Escobar, in Córdoba, report problems on their streets.",
    "home.barrito.audience": "Designed for older people, on their phones.",
    "home.barrito.usage": "Non-profit, with around 50 users a day.",
    "home.projects.cta": "See all projects",
    "home.experience.cta": "See my experience",
    "home.stack.short": "TypeScript, React, Next.js, Node.js, Go and more.",
    "home.stack.cta": "See",
    "home.stack.ctaRest": "my tech stack",
    "home.about.blurb": "My path, how I work and what I enjoy away from code.",
    "home.about.short": "Córdoba, Argentina. Native Spanish and B2 English.",
    "home.about.cta": "Read more",

    "contact.title": "Contact",
    "contact.lead": "A role, a project or a question?",
    "contact.cta": "Write to me",
    "contact.copied": "Address copied",
    "contact.subject": "Contact from battaglino.dev",

    "about.journey": "My journey",
    "about.work": "How I work",
    "about.facts": "Details",
    "about.interests": "What I enjoy",
    "about.location": "Location",
    "about.education": "Education",
    "about.languages": "Languages",

    "experience.title": "Work experience",
    "experience.stack": "Tech stack",
    "experience.education": "Education",
    "experience.degree": "Systems Engineering",
    "experience.school": "Universidad Tecnológica Nacional (UTN FRC), through second year",
    "experience.english": "English",
    "experience.englishLevel": "B2 level",

    "projects.habita.siteAlt": "The habita.ar home page, with a neighbor asking from her window how much she pays this month",
    "projects.habita.siteCaption": "The habita.ar home page",
    "projects.habita.appAlt": "Habita in use: the rent collection screen and, next to it, a contract on a phone. Demo data",
    "projects.habita.appCaption": "The back office, with demo data",
    "projects.barrito.alt": "Barrito's home screen on a phone, with buttons to report a problem and see your reports",
    "projects.reborn.alt": "The Comunidad Reborn home page: the name in golden pixel letters on a dark background",

    "notFound.title": "Page not found",
    "notFound.body": "This address doesn't exist or has changed.",
    "notFound.cta": "Go to the home page",

    "blog.blurb": "Notes on development, TypeScript and building products.",
    "blog.readMore": "Read the post",
    "blog.published": "Published",
    "blog.updated": "Updated",
    "blog.empty.title": "No posts yet",
    "blog.empty.body": "I write here about development and the things I build.",
    "blog.back": "All posts",
    "blog.about": "About this blog",
    "blog.topics": "Topics",
  },
  es: {
    "site.tagline": "Desarrollador Full Stack",
    "site.role": "Software Engineer",

    "nav.main": "Principal",
    "nav.about": "Sobre mí",
    "nav.projects": "Proyectos",
    "nav.experience": "Experiencia",
    "nav.blog": "Blog",
    "nav.skip": "Ir al contenido",

    "menu.label": "Menú",
    "menu.open": "Abrir el menú",
    "menu.close": "Cerrar el menú",

    "controls.language": "Idioma",
    "controls.theme.toDark": "Cambiar al tema oscuro",
    "controls.theme.toLight": "Cambiar al tema claro",
    "controls.theme.dark": "Tema oscuro",
    "controls.theme.light": "Tema claro",

    "actions.cv": "Abrir CV",
    "actions.email": "Escribirme",

    "home.heading": "Hola, soy Renzo",
    "home.portrait": "Retrato ilustrado de Renzo",
    "home.blurb": "Especializado en TypeScript, con experiencia de punta a punta en productos web y fintech.",
    "home.habita.blurb": "Mi producto: un software para inmobiliarias argentinas, en producción y con unos 100 usuarios.",
    "home.habita.cta": "Ver cómo está hecho",
    "home.barrito.what": "Un mapa para que los vecinos de Ombú y Escobar, en Córdoba, avisen problemas del barrio.",
    "home.barrito.audience": "Pensado para gente mayor, desde el celular.",
    "home.barrito.usage": "Sin fines de lucro, con unos 50 usuarios por día.",
    "home.projects.cta": "Ver todos los proyectos",
    "home.experience.cta": "Ver mi experiencia",
    "home.stack.short": "TypeScript, React, Next.js, Node.js, Go y más.",
    "home.stack.cta": "Ver",
    "home.stack.ctaRest": "mis tecnologías",
    "home.about.blurb": "Mi recorrido, cómo trabajo y qué me gusta fuera del código.",
    "home.about.short": "Córdoba, Argentina. Español nativo e inglés B2.",
    "home.about.cta": "Leer más",

    "contact.title": "Contacto",
    "contact.lead": "¿Un puesto, un proyecto o una pregunta?",
    "contact.cta": "Escribime",
    "contact.copied": "Dirección copiada",
    "contact.subject": "Contacto desde battaglino.dev",

    "about.journey": "Mi recorrido",
    "about.work": "Cómo trabajo",
    "about.facts": "Datos",
    "about.interests": "Qué me gusta",
    "about.location": "Ubicación",
    "about.education": "Formación",
    "about.languages": "Idiomas",

    "experience.title": "Experiencia laboral",
    "experience.stack": "Tecnologías",
    "experience.education": "Formación",
    "experience.degree": "Ingeniería en Sistemas",
    "experience.school": "Universidad Tecnológica Nacional (UTN FRC), hasta segundo año",
    "experience.english": "Inglés",
    "experience.englishLevel": "Nivel B2",

    "projects.habita.siteAlt": "Portada de habita.ar, con una vecina que pregunta desde su ventana cuánto paga este mes",
    "projects.habita.siteCaption": "La portada de habita.ar",
    "projects.habita.appAlt": "Habita en uso: la pantalla de cobranzas y, al lado, la ficha de un contrato en el celular. Datos de demostración",
    "projects.habita.appCaption": "El backoffice, con datos de demostración",
    "projects.barrito.alt": "Inicio de Barrito en el celular, con los botones Avisar un problema y Mis avisos",
    "projects.reborn.alt": "Portada de Comunidad Reborn: el nombre en letras doradas pixeladas sobre fondo oscuro",

    "notFound.title": "No encontramos esta página",
    "notFound.body": "Esta dirección no existe o cambió.",
    "notFound.cta": "Ir al inicio",

    "blog.blurb": "Notas sobre desarrollo, TypeScript y construir productos.",
    "blog.readMore": "Leer el artículo",
    "blog.published": "Publicado",
    "blog.updated": "Actualizado",
    "blog.empty.title": "Todavía no hay artículos",
    "blog.empty.body": "Acá escribo sobre desarrollo y las cosas que construyo.",
    "blog.back": "Todos los artículos",
    "blog.about": "Sobre el blog",
    "blog.topics": "Temas",
  },
} as const;

export type UIKey = keyof (typeof ui)["en"];

export function useTranslations(lang: Lang) {
  return (key: UIKey): string => ui[lang][key];
}

/** Page <title> and meta description per route, per language. */
export const meta: Record<Lang, Record<string, { title: string; description: string }>> = {
  en: {
    "/": {
      title: "Home",
      description:
        "Renzo Luis Battaglino - Full Stack Developer from Córdoba, Argentina, specialized in TypeScript, Next.js and Node.js. Builder of Habita, software for real estate agencies, with fintech experience at Lannis.",
    },
    "/about": {
      title: "About me",
      description:
        "Full Stack Developer specialized in TypeScript, with end-to-end experience across web products and fintech. Based in Córdoba, Argentina.",
    },
    "/experience": {
      title: "Work experience",
      description:
        "Renzo Luis Battaglino, creator of Habita, with experience at Lannis (fintech: tax settlement and e-invoicing) and Edison. Tech stack and education.",
    },
    "/projects": {
      title: "Projects",
      description:
        "Habita, software for Argentine real estate agencies with around 100 users, Barrito, a non-profit neighborhood map, and Comunidad Reborn. Built with Next.js, Go and PostgreSQL.",
    },
    "/blog": {
      title: "Blog",
      description:
        "Notes on web development, TypeScript and building products - by Renzo Luis Battaglino.",
    },
  },
  es: {
    "/": {
      title: "Inicio",
      description:
        "Renzo Luis Battaglino - Desarrollador Full Stack de Córdoba, Argentina, especializado en TypeScript, Next.js y Node.js. Creador de Habita, software para inmobiliarias, con experiencia en fintech en Lannis.",
    },
    "/about": {
      title: "Sobre mí",
      description:
        "Desarrollador Full Stack especializado en TypeScript, con experiencia end-to-end en productos web y fintech. Radicado en Córdoba, Argentina.",
    },
    "/experience": {
      title: "Experiencia laboral",
      description:
        "Renzo Luis Battaglino, creador de Habita, con experiencia en Lannis (fintech: liquidación de impuestos y facturación electrónica) y en Edison. Tecnologías y formación.",
    },
    "/projects": {
      title: "Proyectos",
      description:
        "Habita, un software para inmobiliarias argentinas con unos 100 usuarios, Barrito, un mapa vecinal sin fines de lucro, y Comunidad Reborn. Hechos con Next.js, Go y PostgreSQL.",
    },
    "/blog": {
      title: "Blog",
      description:
        "Notas sobre desarrollo web, TypeScript y construir productos, por Renzo Luis Battaglino.",
    },
  },
};
