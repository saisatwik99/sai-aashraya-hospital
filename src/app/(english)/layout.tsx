import { SiteDocument, siteViewport } from "@/components/site-document";
import { defaultLocale } from "@/i18n/locales";
import { pageMetadata } from "@/lib/metadata";

/* English is at the root of the site: "/". The other languages are in `app/[lang]`. */
export const metadata = pageMetadata(defaultLocale);
export const viewport = siteViewport;

export default function EnglishLayout({ children }: LayoutProps<"/">) {
  return <SiteDocument locale={defaultLocale}>{children}</SiteDocument>;
}
