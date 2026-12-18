import { type PageId, phones } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";
import { telHref } from "@/lib/format";
import { sectionHref } from "@/lib/links";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

/** What every page has around it: the two telephone numbers, the header, and the footer. */
export function PageShell({
  locale,
  t,
  current,
  children,
}: {
  locale: Locale;
  t: Dictionary;
  /** The page being shown, when it is not the home page. */
  current?: PageId;
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader locale={locale} brand={t.brand} nav={t.nav} labels={t.header} current={current}>
        <div className="contact-lines">
          <a href={phones.helpline ? telHref(phones.helpline) : sectionHref("appointments", locale)}>
            {t.appointments.phoneLabel}
            <span>{phones.helpline ?? t.common.toBeAnnounced}</span>
          </a>
          <a href={phones.emergency ? telHref(phones.emergency) : sectionHref("emergency", locale)}>
            <span className="pulse-dot" aria-hidden="true" />
            {t.emergency.phoneLabel}
            <span>{phones.emergency ?? t.common.toBeAnnounced}</span>
          </a>
        </div>
      </SiteHeader>
      <main id="top">{children}</main>
      <SiteFooter locale={locale} t={t} current={current} />
    </>
  );
}
