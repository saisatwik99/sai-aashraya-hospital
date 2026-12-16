import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteDocument, siteViewport } from "@/components/site-document";
import { isLocale, translatedLocales } from "@/i18n/locales";
import { pageMetadata } from "@/lib/metadata";

/* Kannada, Telugu, Tamil and Hindi: "/kn/", "/te/", "/ta/" and "/hi/". Nothing else is a page. */
export const dynamicParams = false;
export const generateStaticParams = () => translatedLocales.map((lang) => ({ lang }));
export const viewport = siteViewport;

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? pageMetadata(lang) : {};
}

export default async function TranslatedLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <SiteDocument locale={lang}>{children}</SiteDocument>;
}
