import manifest from "./photos.json";

/*
 * The photographs in `public/photos`. Each one is stored at a few widths;
 * `photos.json` records the size of every photograph and the widths it has.
 */
export const photos = manifest;

export type PhotoName = keyof typeof manifest;
