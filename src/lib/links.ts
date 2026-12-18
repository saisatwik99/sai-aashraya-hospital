import { type PageId, pages, type SiteLink } from "@/config/site";
import { defaultLocale, type Locale, localePath } from "@/i18n/locales";
import { withBasePath } from "./base-path";

/** Whether a page has been written in the given language. */
export const hasPage = (page: PageId, locale: Locale) => (pages[page].locales as readonly Locale[]).includes(locale);

/** The address of a section of the home page, from any page of the site. */
export const sectionHref = (section: string, locale: Locale) => `${localePath(locale)}#${section}`;

/** The address of a page in the given language, or of that language's home page where the page has not been translated. */
export function pageHref(page: PageId | undefined, locale: Locale) {
  if (!page || !hasPage(page, locale)) return localePath(locale);
  const { path } = pages[page];
  return withBasePath(locale === defaultLocale ? path : `/${locale}${path}`);
}

/** Where a link of the header or the footer leads, for a reader of the given language. */
export function linkHref(link: SiteLink, locale: Locale) {
  if (link.url) return link.url;
  if (link.page && hasPage(link.page, locale)) return pageHref(link.page, locale);
  // Volunteer has no localised home section. Use the English draft until it is translated.
  if (link.page && !link.section) return pageHref(link.page, defaultLocale);
  return sectionHref(link.section ?? "top", locale);
}

/** A link that leads away from the site opens in a new tab. */
export const newTabProps = (link: SiteLink) => (link.url ? { target: "_blank", rel: "noopener" } : {});
