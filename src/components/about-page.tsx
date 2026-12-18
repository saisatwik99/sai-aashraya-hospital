import { about } from "@/content/about";
import { getDictionary } from "@/i18n/get-dictionary";
import { defaultLocale } from "@/i18n/locales";
import { Campus } from "./about/campus";
import { Gallery } from "./about/gallery";
import { Making } from "./about/making";
import { Opening } from "./about/opening";
import { People } from "./about/people";
import { Planned } from "./about/planned";
import { Purpose } from "./about/purpose";
import { Story } from "./about/story";
import { Trust } from "./about/trust";
import { PageShell } from "./page-shell";

/**
 * The About page: how the hospital came to be, what it is for, whose it is,
 * who serves in it, what stands on the campus, and what is planned. It is
 * told in Sai Aashraya's own words (`src/content/about.ts`).
 */
export function AboutPage() {
  const t = getDictionary(defaultLocale);
  return (
    <PageShell locale={defaultLocale} t={t} current="about">
      <Opening content={about} />
      <Story content={about} t={t} />
      <Making content={about} />
      <Purpose content={about} />
      <Trust content={about} t={t} />
      <People content={about} />
      <Campus content={about} />
      <Gallery />
      <Planned content={about} />
    </PageShell>
  );
}
