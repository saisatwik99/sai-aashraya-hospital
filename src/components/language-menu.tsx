import type { PageId } from "@/config/site";
import { type Locale, languageNames, locales } from "@/i18n/locales";
import { pageHref } from "@/lib/links";
import { GlobeIcon } from "./icons";

/**
 * The five languages of the site. Each leads to the page being shown in that
 * language, or to that language's home page where the page has not been translated.
 */
export function LanguageMenu({ locale, label, page }: { locale: Locale; label: string; page?: PageId }) {
  return (
    <details className="languages">
      <summary aria-label={label} title={label}>
        <GlobeIcon className="size-5" />
      </summary>
      <ul>
        {locales.map((code) => {
          const current = code === locale;
          return (
            <li key={code}>
              {/* A plain link: each language is a document of its own, with its own <html lang> and title. */}
              <a
                href={pageHref(page, code)}
                hrefLang={code}
                lang={code}
                aria-current={current ? "page" : undefined}
                className="block px-4 py-3 hover:bg-tint aria-[current=page]:bg-tint"
              >
                {languageNames[code]}
              </a>
            </li>
          );
        })}
      </ul>
    </details>
  );
}
