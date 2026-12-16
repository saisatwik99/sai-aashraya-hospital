import type { Viewport } from "next";
import { Figtree, Newsreader } from "next/font/google";
import type { Locale } from "@/i18n/locales";
import "@/app/globals.css";

/* The two typefaces of the Sai Aashraya web app: Newsreader for titles, Figtree for everything else. */
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const siteViewport: Viewport = {
  themeColor: "#fbf9f6",
};

/** The `<html>` and `<body>` of every page, in the page's language. */
export function SiteDocument({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} className={`${newsreader.variable} ${figtree.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
