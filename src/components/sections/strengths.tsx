import { useTranslations } from "next-intl";
import { SectionHeader } from "@/components/ui/section-header";
import { keysOf, sectionNumbers, strengthIcons } from "@/content/site";

export function Strengths() {
  const t = useTranslations("strengths");

  return (
    <section id="strengths" aria-labelledby="strengths-title" className="relative py-20 md:py-24">
      <div className="container-page grid gap-12 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-16">
        <SectionHeader
          num={sectionNumbers.strengths}
          eyebrow={t("eyebrow")}
          title={t("title")}
          titleId="strengths-title"
          intro={t("intro")}
          size="3"
          className="lg:sticky lg:top-28 lg:mb-0 lg:self-start"
        />
        <ol className="border-t border-line">
          {keysOf(strengthIcons).map((key, i) => {
            const Icon = strengthIcons[key];
            return (
              <li key={key} className="reveal border-b border-line">
                <div className="group grid grid-cols-[48px_minmax(0,1fr)_24px] items-start gap-4 py-6">
                  <span className="caption-4 pt-0.5 font-mono text-coral">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="heading-6 mb-2 transition duration-500 ease-brand group-hover:text-peach motion-safe:group-hover:translate-x-2">
                      {t(`items.${key}.title`)}
                    </h3>
                    <p className="body-3 max-w-[560px] text-muted">{t(`items.${key}.text`)}</p>
                  </div>
                  <Icon
                    aria-hidden
                    className="size-6 text-surface-4 transition duration-500 ease-brand group-hover:text-coral motion-safe:group-hover:-rotate-8"
                  />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
