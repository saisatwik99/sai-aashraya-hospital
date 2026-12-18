import type { Metadata } from "next";
import { AboutPage } from "@/components/about-page";
import { about } from "@/content/about";

/* The About page is in English alone until the Trust approves its words; see `pages` in `src/config/site.ts`. */
export const metadata: Metadata = about.meta;

export default function EnglishAboutPage() {
  return <AboutPage />;
}
