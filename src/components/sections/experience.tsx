import { useTranslations } from "next-intl";
import { SectionHeader } from "@/components/ui/section-header";
import { Tags } from "@/components/ui/tag";
import { extraIcons, jobLinks, keysOf, sectionNumbers } from "@/content/site";
import { richAt } from "@/lib/rich-tags";
import { Spaceship } from "./spaceship";

function JobRow({ id }: { id: keyof typeof jobLinks }) {
  const t = useTranslations("experience");
  const { companyUrl, current } = jobLinks[id];
  const bullets = t.raw(`jobs.${id}.bullets`) as string[];
  const note = t(`jobs.${id}.note`);

  return (
    <li className="reveal border-b border-line">
      <article className="grid gap-4 py-10 md:grid-cols-[200px_minmax(0,1fr)] md:gap-8">
        <div className="flex flex-col items-start gap-3 text-peach">
          <span className="title-4 font-mono">{t(`jobs.${id}.years`)}</span>
          {current && (
            <span className="caption-3 inline-flex items-center gap-2 rounded-full bg-coral py-0.5 pl-2 pr-3 text-on-coral before:size-1.5 before:rounded-full before:bg-on-coral">
              {t("currentLabel")}
            </span>
          )}
        </div>
        <div>
          <h3 className="heading-5 mb-1">{t(`jobs.${id}.role`)}</h3>
          <p className="title-3 mb-6">
            <a href={companyUrl} target="_blank" rel="noopener" className="text-coral transition-colors duration-300 ease-brand hover:text-coral-hover">
              {t(`jobs.${id}.company`)}
            </a>
            {note && <span className="text-muted"> · {note}</span>}
          </p>
          <ul className="body-3 grid gap-3">
            {bullets.map((_, i) => (
              <li
                key={i}
                className="relative pl-6 text-muted before:absolute before:left-0.5 before:top-2 before:size-2 before:rounded-full before:bg-coral"
              >
                {richAt(t, `jobs.${id}.bullets.${i}`)}
              </li>
            ))}
          </ul>
          <Tags items={t.raw(`jobs.${id}.tags`) as string[]} />
        </div>
      </article>
    </li>
  );
}

export function Experience() {
  const t = useTranslations("experience");
  return (
    <section id="experience" aria-labelledby="experience-title" className="relative overflow-hidden py-20 md:py-24">
      <Spaceship />
      <div className="container-page relative z-[1]">
        <SectionHeader
          num={sectionNumbers.experience}
          eyebrow={t("eyebrow")}
          title={t("title")}
          titleId="experience-title"
          intro={t("intro")}
        />
        <ol className="border-t border-line">
          {keysOf(jobLinks).map((id) => <JobRow key={id} id={id} />)}
        </ol>

        <div className="grid gap-8 pt-10 md:grid-cols-2">
          {keysOf(extraIcons).map((key) => {
            const Icon = extraIcons[key];
            const items = t.raw(`extras.${key}.items`) as Array<{ name: string; detail: string }>;
            return (
              <div key={key} className="reveal">
                <h3 className="caption-4 mb-4 flex items-center gap-2 font-mono text-muted">
                  <Icon aria-hidden className="size-4 text-coral" />
                  {t(`extras.${key}.title`)}
                </h3>
                <dl className="grid gap-4">
                  {items.map(({ name, detail }) => (
                    <div key={name}>
                      <dt className="title-2">{name}</dt>
                      <dd className="caption-2 text-muted">{detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
