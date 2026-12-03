import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

// GitHub Pages serves this repo from https://amyraydroui.github.io/Portfolio/,
// so production builds live under /Portfolio. The dev server stays at the root.
const basePath = process.env.NODE_ENV === "production" ? "/Portfolio" : "";

const nextConfig: NextConfig = {
  // Static HTML export for GitHub Pages (cacheComponents and
  // partialPrefetching are not supported with output: "export").
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withNextIntl(nextConfig);
