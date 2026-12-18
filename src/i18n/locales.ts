import { withBasePath } from "@/lib/base-path";

/*
 * The five languages of the site. English is served at `/`; each of the
 * others has its own address: `/kn/`, `/te/`, `/ta/`, `/hi/`.
 */
export const locales = ["en", "kn", "te", "ta", "hi"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** The languages that live under `/[lang]/`: all of them but English. */
export const translatedLocales = locales.filter((locale) => locale !== defaultLocale);

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** The address of the page in the given language. */
export const localePath = (locale: Locale) => withBasePath(locale === defaultLocale ? "/" : `/${locale}/`);

export const languageNames: Record<Locale, string> = {
  en: "English",
  kn: "ಕನ್ನಡ",
  te: "తెలుగు",
  ta: "தமிழ்",
  hi: "हिन्दी",
};
