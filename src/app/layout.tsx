import type { Metadata, Viewport } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import "@fontsource-variable/manrope";
import "@fontsource-variable/geist-mono";
import "./globals.css";

import { Starfield } from "@/components/starfield";
import { RevealObserver } from "@/components/reveal-observer";
import galaxySmall from "@/assets/galaxy-sm.jpg";

// Canonical URLs always point at the production domain, so mirrors (GitHub Pages) don't compete with it.
const SITE = "https://amyraydroui.com";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("meta");
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL!),
    title: t("title"),
    description: t("description"),
    keywords: t("keywords"),
    authors: [{ name: t("name"), url: SITE }],
    creator: t("name"),
    alternates: { canonical: `${SITE}/` },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    openGraph: {
      type: "profile",
      url: `${SITE}/`,
      siteName: t("name"),
      locale: "en_US",
      firstName: "Amy",
      lastName: "Ray Droui",
      title: t("ogTitle"),
      description: t("ogDescription"),
      images: [{ url: galaxySmall.src, width: galaxySmall.width, height: galaxySmall.height, alt: t("ogImageAlt") }],
    },
    twitter: { card: "summary_large_image", title: t("ogTitle"), description: t("ogDescription") },
  };
}

export const viewport: Viewport = { themeColor: "#08040C" };

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();
  const t = await getTranslations("nav");

  return (
    <html lang={locale} suppressHydrationWarning>
      <body>
        {/* Runs before first paint, so scroll reveals only hide content when JavaScript is on */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <NextIntlClientProvider>
          <Starfield />
          <a
            href="#main"
            className="button-sm fixed left-4 top-4 z-[100] -translate-y-[200%] rounded-lg bg-coral px-3 py-2 text-on-coral transition-transform duration-500 ease-brand focus-visible:translate-y-0"
          >
            {t("skipLink")}
          </a>
          {children}
          <RevealObserver />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
