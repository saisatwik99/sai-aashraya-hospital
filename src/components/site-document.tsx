import type { Viewport } from "next";
import {
  Faculty_Glyphic,
  Instrument_Sans,
  Noto_Serif_Devanagari,
  Noto_Serif_Kannada,
  Noto_Serif_Tamil,
  Noto_Serif_Telugu,
} from "next/font/google";
import type { Locale } from "@/i18n/locales";
import "@/app/globals.css";

const display = Faculty_Glyphic({ weight: "400", variable: "--faculty", subsets: ["latin"] });
const body = Instrument_Sans({ variable: "--instrument", subsets: ["latin"] });
// Load script-specific faces on demand, without preloading four sets of glyphs.
const kannada = Noto_Serif_Kannada({ variable: "--kannada", weight: "400", preload: false });
const telugu = Noto_Serif_Telugu({ variable: "--telugu", weight: "400", preload: false });
const tamil = Noto_Serif_Tamil({ variable: "--tamil", weight: "400", preload: false });
const hindi = Noto_Serif_Devanagari({ variable: "--devanagari", weight: "400", preload: false });
const fonts = [display, body, kannada, telugu, tamil, hindi].map((font) => font.variable).join(" ");

export const siteViewport: Viewport = {
  themeColor: "#1d1612",
};

/** The `<html>` and `<body>` of every page, in the page's language. */
export function SiteDocument({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} className={fonts}>
      <body>{children}</body>
    </html>
  );
}
