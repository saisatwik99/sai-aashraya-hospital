import { phones } from "@/config/site";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/locales";
import { About } from "./sections/about";
import { Appointments } from "./sections/appointments";
import { Emergency } from "./sections/emergency";
import { FreeCare } from "./sections/free-care";
import { Hero } from "./sections/hero";
import { Questions } from "./sections/questions";
import { Services } from "./sections/services";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

/** The whole site: one page, in the order a patient needs it. */
export function HomePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <>
      <SiteHeader locale={locale} brand={t.brand} nav={t.nav} labels={t.header} helpline={phones.helpline} />
      <main id="top">
        <Hero locale={locale} t={t} />
        <FreeCare t={t} />
        <Services t={t} />
        <Appointments t={t} />
        <Emergency t={t} />
        <About t={t} />
        <Questions t={t} />
      </main>
      <SiteFooter t={t} />
    </>
  );
}
