import type { Locale } from "@/i18n/locales";
import type { AboutPhotoName, PhotoName, SharedPhotoName } from "./photos";

/*
 * Everything about the site that is the same in every language: telephone
 * numbers, links, and which photograph goes where. The words are in
 * `src/i18n/dictionaries`.
 */

/*
 * The two telephone numbers have not been confirmed. While a number is `null`
 * the page says so instead of showing a number; set it (for example
 * "+91 80 0000 0000") and every call button on the page starts working.
 */
export const phones: { helpline: string | null; emergency: string | null } = {
  helpline: null,
  emergency: null,
};

export const mainSite = "https://saiaashraya.org";
export const mainSiteLabel = "saiaashraya.org";
export const hospitalStoryUrl = `${mainSite}/saiaashraya-super-speciality-hospital`;
export const volunteerUrl = `${mainSite}/volunteer`;
export const hospitalUpdateUrl = "https://saiaashraya.substack.com/p/hridaya-spandanam-2025-26";

/*
 * The pages of the site besides the home page, and the languages each one has
 * been written in. A page is written in English first and translated once the
 * Trust has approved its words.
 */
export const pages = {
  about: { path: "/about/", locales: ["en"] },
  services: { path: "/services/", locales: ["en"] },
  volunteer: { path: "/volunteer/", locales: ["en"] },
} as const satisfies Record<string, { path: string; locales: readonly Locale[] }>;

export type PageId = keyof typeof pages;

/** A link in the header or the footer. `src/lib/links.ts` turns it into an address. */
export type SiteLink = {
  /** The key of the link's label in a dictionary's `nav`. */
  id: "about" | "services" | "appointments" | "questions" | "volunteer" | "contribute";
  /** The section of the home page it leads to, by the section's `id`. */
  section?: string;
  /** The page it leads to, in the languages that have that page; in the others it leads to `section`. */
  page?: PageId;
  /** An address on another site. It opens in a new tab. */
  url?: string;
};

const pageLinks = {
  about: { id: "about", section: "about", page: "about" },
  services: { id: "services", page: "services", section: "services" },
  appointments: { id: "appointments", section: "appointments" },
  questions: { id: "questions", section: "questions" },
  volunteer: { id: "volunteer", page: "volunteer" },
  contribute: { id: "contribute", url: `${mainSite}/contribute` },
} satisfies Record<SiteLink["id"], SiteLink>;

/* The Trust handles contributions on its own site, separate from patient care. */
export const headerLinks: SiteLink[] = [
  pageLinks.about,
  pageLinks.services,
  pageLinks.appointments,
  pageLinks.volunteer,
  pageLinks.contribute,
];

export const footerLinks: SiteLink[] = [
  pageLinks.about,
  pageLinks.services,
  pageLinks.appointments,
  pageLinks.questions,
  pageLinks.volunteer,
  pageLinks.contribute,
];

/**
 * A photograph and the point in it that must stay in view when it is cropped
 * (a CSS `object-position`). Unless it says otherwise, it is one of the
 * photographs described in all five languages.
 */
export type FramedPhoto<Name extends PhotoName = SharedPhotoName> = { photo: Name; focus?: string };

/** Each slide has its own responsive crop and caption identifying the campus or camp. */
export const heroSlides = [
  { photo: "hospital-front", crop: "hospital", caption: "campusCaption" },
  { photo: "camp", crop: "listening", caption: "photoCaption" },
  { photo: "care", crop: "checkup", caption: "checkupCaption" },
] as const;

/** How long each photograph at the top of the page is shown, in milliseconds. */
export const heroSlideDuration = 9000;

export const serviceAreas: (FramedPhoto & { id: "cardiac" | "motherChild" })[] = [
  { id: "cardiac", photo: "echo", focus: "60% 50%" },
  { id: "motherChild", photo: "mother-child", focus: "50% 30%" },
];

export const appointmentSteps = ["call", "visit", "papers"] as const;

export const hospitalPhoto: FramedPhoto = { photo: "hospital-front", focus: "50% 70%" };

/** The hospital in numbers. The label of each is in a dictionary's `about.figures`. */
export const hospitalFigures = [
  { id: "beds", value: "220" },
  { id: "acres", value: "5" },
  { id: "areas", value: "2" },
] as const;

/*
 * The About page.
 */

/** The hospital from the air, beneath the page's title. */
export const campusPhoto: FramedPhoto<AboutPhotoName> = { photo: "campus", focus: "50% 72%" };

/** Photographs from the medicare camps, beside the story of how the hospital came to be. */
export const storyPhoto: FramedPhoto = { photo: "joy", focus: "50% 40%" };
export const storyCampPhotos: FramedPhoto[] = [
  { photo: "echo", focus: "50% 50%" },
  { photo: "checkup", focus: "50% 30%" },
];

/** The site of the hospital, from bare land to the painted building, in order. */
export const makingPhotos = [
  "site-2021-10",
  "site-2022-01",
  "site-2022-07",
  "site-2023-03",
  "site-2024-12",
  "site-2025-08",
] as const satisfies readonly AboutPhotoName[];

/** The four pillars of Sai Aashraya's Seva, each with a photograph of that work. */
export const pillars = [
  { id: "food", photo: "pillar-food", focus: "50% 30%" },
  { id: "medicare", photo: "camp", focus: "44% 50%" },
  { id: "educare", photo: "pillar-educare", focus: "50% 50%" },
  { id: "sociocare", photo: "pillar-sociocare", focus: "50% 50%" },
] as const satisfies readonly (FramedPhoto<PhotoName> & { id: string })[];
