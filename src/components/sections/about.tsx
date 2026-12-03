import { useTranslations } from "next-intl";
import { Media } from "@/components/ui/media";
import { Eyebrow } from "@/components/ui/section-header";
import { keysOf, sectionNumbers, statIcons } from "@/content/site";
import amyPhoto from "@/assets/amy.jpg";

export function About() {
  const t = useTranslations("about");
  const paragraphs = t.raw("paragraphs") as string[];

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative overflow-x-clip py-20 md:py-24"
    >
      <div className="container-page">
        <div className="grid items-center gap-12 min-[900px]:grid-cols-[300px_minmax(0,1fr)] min-[900px]:gap-20">
          <div className="reveal relative mx-auto size-[220px] min-[900px]:size-[300px]">
            <span
              aria-hidden
              className="absolute -inset-6 rounded-full border border-dashed border-peach/30 motion-safe:animate-spin-slow before:absolute before:-left-2 before:top-1/2 before:-mt-2 before:size-4 before:rounded-full before:bg-coral motion-reduce:hidden"
            />
            <Media
              src={amyPhoto}
              alt={t("photoAlt")}
              sizes="300px"
              className="size-full rounded-full border border-peach/20"
              imgClassName="rounded-full"
            />
          </div>
          <div className="reveal">
            <Eyebrow num={sectionNumbers.about} label={t("eyebrow")} />
            <h2 id="about-title" className="heading-2 mb-6 text-peach">
              {t("title")}
            </h2>
            <div className="space-y-3">
              {paragraphs.map((p) => (
                <p key={p} className="body-3 text-muted">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>

        <ul
          aria-label={t("statsLabel")}
          className="reveal mt-12 grid grid-cols-2 border-y border-line md:grid-cols-4 [&>li+li]:shadow-[-1px_0_0_var(--color-line)] max-md:[&>li:nth-child(3)]:shadow-[0_-1px_0_var(--color-line)] max-md:[&>li:nth-child(4)]:shadow-[-1px_0_0_var(--color-line),0_-1px_0_var(--color-line)]"
        >
          {keysOf(statIcons).map((key) => {
            const Icon = statIcons[key];
            return (
              <li key={key} className="group px-4 py-6">
                <span
                  aria-hidden
                  className="mb-4 inline-grid size-10 place-items-center rounded-full border border-peach/20 text-coral transition duration-500 ease-brand group-hover:border-coral/60 motion-safe:group-hover:-translate-y-0.5"
                >
                  <Icon className="size-5" />
                </span>
                <p className="flex items-baseline gap-2 text-peach">
                  <span className="heading-3">{t(`stats.${key}.value`)}</span>
                  <span className="title-3 text-coral">
                    {t(`stats.${key}.unit`)}
                  </span>
                </p>
                <p className="caption-2 mt-1 text-muted">
                  {t(`stats.${key}.label`)}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
