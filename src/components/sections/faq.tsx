import { useMessages, useTranslations } from "next-intl";
import { PlusIcon } from "@phosphor-icons/react/ssr";
import { SectionHeader } from "@/components/ui/section-header";
import { keysOf, sectionNumbers } from "@/content/site";
import { richTags, richValues } from "@/lib/rich-tags";

export function Faq() {
  const t = useTranslations("faq");
  const { items } = useMessages().faq;

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative py-20 md:py-24">
      <div className="container-page grid gap-12 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-16">
        <SectionHeader
          num={sectionNumbers.faq}
          eyebrow={t("eyebrow")}
          title={t("title")}
          titleId="faq-title"
          intro={t.rich("intro", richTags)}
          size="3"
          className="lg:sticky lg:top-28 lg:mb-0 lg:self-start"
        />
        <div className="reveal border-t border-line">
          {keysOf(items).map((key, i) => (
            <details key={key} className="group border-b border-line">
              <summary className="title-2 grid cursor-pointer list-none grid-cols-[40px_minmax(0,1fr)_24px] items-center gap-3 py-6 transition-colors duration-300 ease-brand hover:text-peach [&::-webkit-details-marker]:hidden">
                <span className="caption-4 font-mono text-coral">{String(i + 1).padStart(2, "0")}</span>
                {t(`items.${key}.q`)}
                <PlusIcon
                  aria-hidden
                  className="size-5 text-muted transition-transform duration-500 ease-brand group-open:rotate-45 group-open:text-coral"
                />
              </summary>
              <p className="body-3 max-w-[680px] pb-6 pl-[52px] pr-6 text-muted group-open:animate-faq-in">
                {t.rich(`items.${key}.a`, { ...richTags, ...richValues })}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
