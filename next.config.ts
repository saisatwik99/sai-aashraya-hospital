import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /*
   * The folder the site is served from, when it does not have a domain to
   * itself: "/sai-aashraya-hospital" on GitHub Pages, where the deploy
   * workflow sets it. `src/lib/base-path.ts` reads the same variable.
   */
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  /* The site is plain HTML, CSS and a little JavaScript: `next build` writes it to `out/`. */
  output: "export",
  /* Each language is a folder with its own index.html (`out/kn/index.html`), which any static host can serve. */
  trailingSlash: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
