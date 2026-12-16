import type { Metadata } from "next";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/locales";

/** The page's title and description, as search engines and browser tabs show them. */
export function pageMetadata(locale: Locale): Metadata {
  const { meta } = getDictionary(locale);
  return { title: meta.title, description: meta.description };
}
