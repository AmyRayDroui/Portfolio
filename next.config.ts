import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

// Vercel (amyraydroui.com) serves from the root; it sets VERCEL=1 at build time.
// GitHub Pages serves https://amyraydroui.github.io/Portfolio/, so other
// production builds live under /Portfolio. The dev server stays at the root.
const onVercel = Boolean(process.env.VERCEL);
const basePath =
  process.env.NODE_ENV === "production" && !onVercel ? "/Portfolio" : "";
const siteUrl = onVercel
  ? "https://amyraydroui.com"
  : "https://amyraydroui.github.io";

const nextConfig: NextConfig = {
  // Static HTML export for GitHub Pages (cacheComponents and
  // partialPrefetching are not supported with output: "export").
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_SITE_URL: siteUrl },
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
