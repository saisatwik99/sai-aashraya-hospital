import type { Dictionary } from "./dictionary";
import { en } from "./dictionaries/en";
import { hi } from "./dictionaries/hi";
import { kn } from "./dictionaries/kn";
import { ta } from "./dictionaries/ta";
import { te } from "./dictionaries/te";
import type { Locale } from "./locales";

const dictionaries: Record<Locale, Dictionary> = { en, kn, te, ta, hi };

/** Every word on the site in the given language. */
export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];
