import type { Metadata } from "next";
import Link from "next/link";
import { useMessages, useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { ArrowLeftIcon } from "@phosphor-icons/react/ssr";
import { textLinkClass } from "@/components/ui/button";
import { keysOf } from "@/content/site";
import { richAt } from "@/lib/rich-tags";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("privacy");
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical: "https://amyraydroui.com/privacy/" },
  };
}

export default function PrivacyPage() {
  const t = useTranslations("privacy");
  const { sections } = useMessages().privacy;

  return (
    <main id="main" className="mx-auto max-w-[680px] px-4 pb-24 pt-20 md:px-8">
      <Link href="/" className={`body-5 ${textLinkClass}`}>
        <ArrowLeftIcon aria-hidden />
        {t("back")}
      </Link>
      {keysOf(sections).map((id, i) => {
        const Heading = i === 0 ? "h1" : "h2";
        return (
          <section key={id} id={id}>
            <Heading className={i === 0 ? "heading-3 mb-4 mt-8" : "heading-5 mb-4 mt-12"}>{sections[id].heading}</Heading>
            <div className="space-y-4">
              {sections[id].paragraphs.map((_, j) => (
                <p key={j} className="body-3 text-muted">
                  {richAt(t, `sections.${id}.paragraphs.${j}`)}
                </p>
              ))}
            </div>
          </section>
        );
      })}
    </main>
  );
}
