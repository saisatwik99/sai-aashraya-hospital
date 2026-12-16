import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
