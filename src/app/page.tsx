import { useTranslations } from "next-intl";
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

export default function Home() {
  const t = useTranslations("meta");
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
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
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
