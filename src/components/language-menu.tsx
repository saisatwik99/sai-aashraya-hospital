import { type Locale, localeInfo, localePath, locales } from "@/i18n/locales";
import { GlobeIcon } from "./icons";

/** The five languages of the site. Each leads to the same page in that language. */
export function LanguageMenu({ locale, label }: { locale: Locale; label: string }) {
  return (
    <details className="relative">
      <summary aria-label={label} className="nav-link max-sm:px-2">
        <GlobeIcon className="h-[18px] w-[18px]" />
        <span className="max-sm:hidden xl:max-[1400px]:hidden">{localeInfo[locale].name}</span>
      </summary>
      <ul className="absolute top-14 right-0 z-10 w-52 rounded-[1.25rem] bg-white p-2 shadow-[0_28px_56px_-24px_rgba(41,27,19,0.45)] ring-1 ring-black/5">
        {locales.map((code) => {
          const current = code === locale;
          return (
            <li key={code}>
              {/* A plain link: each language is a document of its own, with its own <html lang> and title. */}
              <a
                href={localePath(code)}
                hrefLang={code}
                lang={code}
                aria-current={current ? "page" : undefined}
                className={`block rounded-xl px-4 py-2.5 text-[16px] leading-6 transition-colors ${
                  current ? "bg-mist font-semibold text-ink" : "text-ink-soft hover:bg-mist hover:text-ink"
                }`}
              >
                {localeInfo[code].name}
              </a>
            </li>
          );
        })}
      </ul>
    </details>
  );
}
