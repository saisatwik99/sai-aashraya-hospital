import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/locales";
import { PageShell } from "./page-shell";
import { About } from "./sections/about";
import { Appointments } from "./sections/appointments";
import { Emergency } from "./sections/emergency";
import { FreeCare } from "./sections/free-care";
import { Hero } from "./sections/hero";
import { Mission } from "./sections/mission";
import { Questions } from "./sections/questions";
import { Services } from "./sections/services";
import { Updates } from "./sections/updates";

/** The home page, in the order a patient needs it. */
export function HomePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <PageShell locale={locale} t={t}>
      <Hero t={t} />
      <Mission t={t} />
      <Updates t={t} />
      <FreeCare t={t} />
      <Services t={t} locale={locale} />
      <Appointments t={t} />
      <Emergency t={t} />
      <About t={t} locale={locale} />
      <Questions t={t} />
    </PageShell>
  );
}
