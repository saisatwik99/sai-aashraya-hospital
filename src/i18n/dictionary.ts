import type { PhotoName } from "@/config/photos";

type Titled = { title: string; body: string };

/*
 * Every word on the site, in one language. `dictionaries/en.ts` is the
 * original; the other four files must have the same shape, and TypeScript
 * reports any sentence that is missing from one of them.
 */
export type Dictionary = {
  meta: { title: string; description: string };
  brand: {
    name: string;
    /** The line under the name: "Super Speciality Hospital". */
    descriptor: string;
    /** What a screen reader calls the logo, which leads to the top of the page. */
    homeLabel: string;
  };
  nav: {
    about: string;
    services: string;
    appointments: string;
    questions: string;
    volunteer: string;
    contribute: string;
  };
  header: {
    mainNav: string;
    language: string;
    appointments: string;
    menu: string;
    openMenu: string;
    closeMenu: string;
  };
  common: {
    /** Shown in place of a telephone number that has not been confirmed. */
    toBeAnnounced: string;
    /** The small note on a photograph taken at a medicare camp. */
    campChip: string;
    campPhotosNote: string;
  };
  hero: {
    place: string;
    /** The headline, a phrase to a line. */
    title: string[];
    /** The word of the headline that is set in sandal. */
    titleAccent: string;
    lead: string;
    primary: string;
    secondary: string;
    photoCaption: string;
    slideshow: string;
    /** `{current}` and `{total}` are replaced with numbers. */
    slide: string;
  };
  freeCare: { label: string; title: string; points: string[] };
  services: {
    label: string;
    title: string;
    lead: string;
    areas: { cardiac: Titled; motherChild: Titled };
  };
  appointments: {
    label: string;
    title: string;
    lead: string;
    steps: { call: Titled; visit: Titled; papers: Titled };
    after: string;
    phoneLabel: string;
    callLabel: string;
    notice: string;
  };
  emergency: { label: string; title: string; takes: string; doesNotTake: string; phoneLabel: string };
  about: {
    label: string;
    title: string;
    paragraphs: string[];
    figures: { beds: string; acres: string; areas: string };
    hospitalCaption: string;
    stages: { land: string; rising: string; colours: string };
    linkLabel: string;
  };
  faqs: { label: string; title: string; items: { question: string; answer: string }[] };
  contact: { title: string; name: string; address: string };
  footer: {
    motto: string;
    /** The word of the motto that is set in sandal. */
    mottoAccent: string;
    note: string;
    copyright: string;
    onThisPage: string;
    navLabel: string;
  };
  /** What each photograph shows, for people who cannot see it. */
  photoAlt: Record<PhotoName, string>;
};
