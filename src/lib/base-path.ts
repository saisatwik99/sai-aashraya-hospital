/*
 * The folder the site is served from. It is empty when the site has a domain
 * to itself. On GitHub Pages the site lives in a folder named after the
 * repository (`<user>.github.io/<repository>/`), and the build sets this to
 * that folder: see `next.config.ts`.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * The address of one of the site's own files or pages: `withBasePath("/photos/care.jpg")`.
 * Next.js adds the folder to its own files; this is for the addresses the page writes itself.
 */
export const withBasePath = (path: string) => `${basePath}${path}`;
