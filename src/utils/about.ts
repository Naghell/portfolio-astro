import { FaGamepad, FaMusic, FaDrum, FaLaptopCode } from "react-icons/fa6";
import type { IconType } from "react-icons";
import type { Lang } from "../i18n/ui";

export interface AboutData {
  location: string;
  education: string;
  languages: string;
  journey: string;
  work: string;
  interests: { name: string; icon: IconType }[];
}

const en: AboutData = {
  location: "Córdoba, Argentina",
  education: "Systems Engineering at UTN FRC, through second year (2020–2022)",
  languages: "Spanish (native) · English (B2)",
  journey:
    "Games are what got me into code: Lua addons for Garry's Mod and Java plugins for Minecraft, long before any of it was a job. I joined Edison in 2023 knowing the basics and ended up moving its internal systems from no-code to code. Then came Lannis, with taxes and electronic invoicing. Now I'm building Habita, my own product.",
  work: "I use TypeScript across the whole stack. I like owning a feature from the data model and the PRD through to the tests, not just the part people see. At Lannis I worked on the part of the product where a wrong number was a real problem for someone, which is why the tax engine is covered by end-to-end tests.",
  interests: [
    { name: "Game modding", icon: FaGamepad },
    { name: "Music", icon: FaMusic },
    { name: "Playing drums", icon: FaDrum },
    { name: "Side projects", icon: FaLaptopCode },
  ],
};

const es: AboutData = {
  location: "Córdoba, Argentina",
  education: "Ingeniería en Sistemas en UTN FRC, hasta segundo año (2020–2022)",
  languages: "Español (nativo) · Inglés (B2)",
  journey:
    "A la programación llegué por los videojuegos: addons en Lua para Garry's Mod y plugins en Java para Minecraft, mucho antes de que esto fuera un trabajo. Entré a Edison en 2023 con conocimientos básicos y terminé pasando sus sistemas internos del no-code al código. Después vino Lannis, con impuestos y facturación electrónica. Hoy construyo Habita, mi propio producto.",
  work: "Uso TypeScript en todo el stack. Me gusta hacerme cargo de una feature desde el modelo de datos y el PRD hasta los tests, no solo de la parte que se ve. En Lannis trabajé en la parte del producto donde un número mal calculado era un problema real para alguien, y por eso el motor de impuestos está cubierto con tests de punta a punta.",
  interests: [
    { name: "Modding de juegos", icon: FaGamepad },
    { name: "Música", icon: FaMusic },
    { name: "Tocar la batería", icon: FaDrum },
    { name: "Proyectos propios", icon: FaLaptopCode },
  ],
};

export const aboutData = (lang: Lang): AboutData => (lang === "es" ? es : en);
