import manifest from "./photos.json";

/*
 * The photographs in `public/photos`. Each one is stored at a few widths;
 * `photos.json` records the size of every photograph and the widths it has.
 */
export const photos = manifest;

export type PhotoName = keyof typeof manifest;

/*
 * The photographs that are on the About page alone. That page is written in
 * English only for now, so what these show is described in
 * `src/content/about.ts` and not in the five dictionaries.
 */
export const aboutPhotoNames = [
  "campus",
  "site-2021-10",
  "site-2022-01",
  "site-2022-07",
  "site-2023-03",
  "site-2024-12",
  "site-2025-08",
  "pillar-food",
  "pillar-educare",
  "pillar-sociocare",
] as const satisfies readonly PhotoName[];

export type AboutPhotoName = (typeof aboutPhotoNames)[number];

/** Every other photograph: each is described in all five languages. */
export type SharedPhotoName = Exclude<PhotoName, AboutPhotoName>;
