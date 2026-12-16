import type { PhotoName } from "./photos";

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

export type SiteLink = {
  /** The key of the link's label in a dictionary's `nav`. */
  id: "about" | "services" | "appointments" | "questions" | "volunteer" | "contribute";
  href: string;
  /** Leads away from this site, so it opens in a new tab. */
  external?: boolean;
};

const pageLinks = {
  about: { id: "about", href: "#about" },
  services: { id: "services", href: "#services" },
  appointments: { id: "appointments", href: "#appointments" },
  questions: { id: "questions", href: "#questions" },
  volunteer: { id: "volunteer", href: `${mainSite}/volunteer`, external: true },
  contribute: { id: "contribute", href: `${mainSite}/contribute`, external: true },
} satisfies Record<SiteLink["id"], SiteLink>;

/* Giving stays apart from the patient's journey: Volunteer and Contribute lead to the main Sai Aashraya site. */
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

/** A photograph and the point in it that must stay in view when it is cropped (a CSS `object-position`). */
export type FramedPhoto = { photo: PhotoName; focus?: string };

/*
 * Every photograph of people on the site is from Sai Aashraya's medicare
 * camps, not from the hospital, and the page says so on or beneath them.
 */
export const heroSlides: FramedPhoto[] = [
  { photo: "care", focus: "42% 50%" },
  { photo: "schoolboy", focus: "50% 40%" },
  { photo: "blood-pressure", focus: "38% 50%" },
  { photo: "joy", focus: "50% 50%" },
];

/** How long each photograph at the top of the page is shown, in milliseconds. */
export const heroSlideDuration = 5500;

export const serviceAreas: (FramedPhoto & { id: "cardiac" | "motherChild" })[] = [
  { id: "cardiac", photo: "camp", focus: "44% 50%" },
  { id: "motherChild", photo: "mother-child", focus: "50% 18%" },
];

export const campPhotos: PhotoName[] = ["echo", "checkup", "examination", "medicines"];

export const appointmentSteps = ["call", "visit", "papers"] as const;

export const appointmentPhoto: FramedPhoto = { photo: "consult", focus: "62% 50%" };

export const hospitalPhoto: FramedPhoto = { photo: "hospital-front", focus: "50% 100%" };

/** The hospital in numbers. The label of each is in a dictionary's `about.figures`. */
export const hospitalFigures = [
  { id: "beds", value: "220" },
  { id: "acres", value: "5" },
  { id: "areas", value: "2" },
] as const;

/** Three photographs of the hospital being built, in order. */
export const constructionStages = ["land", "rising", "colours"] as const satisfies readonly PhotoName[];
