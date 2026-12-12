import { useMessages, useTranslations } from "next-intl";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Strengths } from "@/components/sections/strengths";
import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { Stack } from "@/components/sections/stack";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";
import { contact } from "@/content/site";
import amy from "@/assets/amy.jpg";

const SITE = "https://amyraydroui.com";

export default function Home() {
  const t = useTranslations("meta");
  const { items: faqMessages } = useMessages().faq;
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: t("name"),
    jobTitle: t("jobTitle"),
    worksFor: { "@type": "Organization", name: t("employer") },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Haifa",
      addressCountry: "IL",
    },
    email: `mailto:${contact.email}`,
    knowsLanguage: t.raw("languages"),
    sameAs: [contact.linkedin, contact.github],
    url: SITE,
    image: `${SITE}${amy.src}`,
    knowsAbout: t("keywords").split(", "),
  };
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: t("name"),
    url: `${SITE}/`,
    inLanguage: "en",
  };
  const faqItems = Object.values(faqMessages)
    .filter((item) => !item.a.includes("{"))
    .map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a.replace(/<\/?[a-z]+>/g, ""),
      },
    }));
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Strengths />
        <Projects />
        <Experience />
        <Stack />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
