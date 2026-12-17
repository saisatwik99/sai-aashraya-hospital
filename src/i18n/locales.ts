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

/*
 * What each language calls itself, and the hospital's promise in that
 * language. These are shown together on every page, whatever its language,
 * so that a reader finds their own. The four translations need a native
 * reader's check.
 */
export const localeInfo: Record<Locale, { name: string; free: string; freeSentence: string }> = {
  en: { name: "English", free: "Free", freeSentence: "Treatment is completely free" },
  kn: { name: "ಕನ್ನಡ", free: "ಉಚಿತ", freeSentence: "ಚಿಕಿತ್ಸೆ ಸಂಪೂರ್ಣವಾಗಿ ಉಚಿತ" },
  te: { name: "తెలుగు", free: "ఉచితం", freeSentence: "చికిత్స పూర్తిగా ఉచితం" },
  ta: { name: "தமிழ்", free: "இலவசம்", freeSentence: "சிகிச்சை முற்றிலும் இலவசம்" },
  hi: { name: "हिन्दी", free: "निःशुल्क", freeSentence: "इलाज पूरी तरह निःशुल्क है" },
};
