import { useTranslations } from "next-intl";
import { SectionHeader } from "@/components/ui/section-header";
import { keysOf, sectionNumbers, stepIcons } from "@/content/site";

// Three planets in the Portfolio colors
const PLANETS = [
  "bg-coral text-on-coral",
  "bg-peach text-on-coral",
  "bg-plum text-peach border border-peach/30",
];

export function Process() {
  const t = useTranslations("process");
  return (
    <section id="process" aria-labelledby="process-title" className="relative py-20 md:py-24">
      <div className="container-page">
        <SectionHeader num={sectionNumbers.process} eyebrow={t("eyebrow")} title={t("title")} titleId="process-title" />
        {/* Dashed orbit line: vertical on small screens, horizontal from 900px */}
        <ol className="reveal relative grid gap-10 before:absolute before:inset-y-6 before:left-6 before:border-l before:border-dashed before:border-peach/30 min-[900px]:grid-cols-3 min-[900px]:gap-8 min-[900px]:before:inset-x-6 min-[900px]:before:bottom-auto min-[900px]:before:top-6 min-[900px]:before:border-l-0 min-[900px]:before:border-t">
          {keysOf(stepIcons).map((key, i) => {
            const Icon = stepIcons[key];
            return (
              <li key={key} className="group relative grid grid-cols-[48px_minmax(0,1fr)] gap-6 min-[900px]:grid-cols-1">
                <span
                  className={`relative z-[1] grid size-12 place-items-center rounded-full transition-transform duration-500 ease-brand motion-safe:group-hover:scale-108 ${PLANETS[i]}`}
                >
                  <Icon aria-hidden className="size-6" />
                </span>
                <div>
                  <span className="caption-4 mb-2 block font-mono text-coral">{t(`steps.${key}.label`)}</span>
                  <h3 className="heading-6 mb-2 text-peach">{t(`steps.${key}.title`)}</h3>
                  <p className="body-6 text-muted">{t(`steps.${key}.text`)}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
