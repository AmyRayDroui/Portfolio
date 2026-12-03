import { useMessages, useTranslations } from "next-intl";
import { SectionHeader } from "@/components/ui/section-header";
import { ToolIcon } from "@/components/ui/tool-icon";
import { keysOf, sectionNumbers, toolIcons } from "@/content/site";

export function Stack() {
  const t = useTranslations("stack");
  const { groups } = useMessages().stack;

  return (
    <section id="stack" aria-labelledby="stack-title" className="relative py-20 md:py-24">
      <div className="container-page grid gap-12 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-16">
        <SectionHeader
          num={sectionNumbers.stack}
          eyebrow={t("eyebrow")}
          title={t("title")}
          titleId="stack-title"
          size="3"
          className="lg:sticky lg:top-28 lg:mb-0 lg:self-start"
        />
        <dl className="border-t border-line">
          {keysOf(groups).map((group) => (
            <div key={group} className="reveal grid gap-2 border-b border-line py-6 md:grid-cols-[200px_minmax(0,1fr)] md:items-baseline md:gap-8">
              <dt className="caption-4 font-mono text-muted">{groups[group].name}</dt>
              <dd className="title-1 flex flex-wrap gap-x-6 gap-y-3">
                {Object.entries(groups[group].tools).map(([tool, label]) => {
                  return (
                    <span key={tool} className="group inline-flex items-center gap-2.5 transition-colors duration-300 ease-brand hover:text-peach">
                      <ToolIcon
                        icon={toolIcons[tool as keyof typeof toolIcons]}
                        className="size-[18px] shrink-0 text-coral transition-transform duration-500 ease-brand motion-safe:group-hover:-translate-y-0.5"
                      />
                      {label}
                    </span>
                  );
                })}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
