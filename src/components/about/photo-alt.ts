import { type AboutPhotoName, aboutPhotoNames, type PhotoName } from "@/config/photos";
import type { AboutContent } from "@/content/about";
import type { Dictionary } from "@/i18n/dictionary";

const isAboutPhoto = (name: PhotoName): name is AboutPhotoName =>
  (aboutPhotoNames as readonly PhotoName[]).includes(name);

/** What a photograph shows. Those on this page alone are described with the page's words; the rest in the dictionary. */
export const photoAlt = (name: PhotoName, content: AboutContent, t: Dictionary) =>
  isAboutPhoto(name) ? content.photoAlt[name] : t.photoAlt[name];
