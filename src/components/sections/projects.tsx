import { useTranslations } from "next-intl";
import { GithubLogoIcon, GlobeIcon } from "@phosphor-icons/react/ssr";
import { TextLink } from "@/components/ui/button";
import { Carousel } from "@/components/ui/carousel";
import { Media } from "@/components/ui/media";
import { SectionHeader } from "@/components/ui/section-header";
import { Tags } from "@/components/ui/tag";
import { keysOf, projectLinks, sectionNumbers } from "@/content/site";

const DOT_COLORS = ["bg-coral", "bg-peach", "bg-plum"];
const external = { target: "_blank", rel: "noopener" };

function ProjectCard({ id }: { id: keyof typeof projectLinks }) {
  const t = useTranslations("projects.items");
  const labels = useTranslations("labels");
  const { url, code, image } = projectLinks[id];
  const name = t(`${id}.name`);

  return (
    <article className="grid items-center gap-8 min-[900px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] min-[900px]:gap-16">
      {/* Browser frame: radius 16 with 8 padding, so the screen gets radius 8 */}
      <a
        href={url}
        {...external}
        aria-label={labels("openLiveSite", { name })}
        className="group block rounded-2xl border border-peach/12 bg-surface-1 p-2 transition duration-500 ease-brand hover:border-coral/50 motion-safe:hover:-translate-y-1"
      >
        <div className="flex items-center gap-3 px-2 pb-3 pt-1">
          <span aria-hidden className="inline-flex gap-1">
            {DOT_COLORS.map((c) => (
              <i key={c} className={`size-2 rounded-full ${c}`} />
            ))}
          </span>
          <span className="caption-5 flex-1 truncate rounded-md bg-surface-2 px-3 py-0.5 font-mono text-muted">
            {new URL(url).host.replace(/^www\./, "")}
          </span>
        </div>
        <Media
          src={image}
          alt={t(`${id}.imageAlt`)}
          sizes="(min-width: 900px) 640px, 100vw"
          className="aspect-[16/10] rounded-lg"
          imgClassName="object-top-left motion-safe:group-hover:scale-[1.02]"
        />
      </a>
      <div>
        <h3 className="heading-4 mb-3 text-peach">{name}</h3>
        <p className="body-3 text-muted">{t(`${id}.description`)}</p>
        <Tags items={t.raw(`${id}.tags`) as string[]} />
        <div className="body-5 mt-8 flex flex-wrap gap-6">
          <TextLink href={url} {...external} className="gap-2 [&_svg]:size-5">
            <GlobeIcon aria-hidden weight="fill" className="text-coral" />
            {labels("liveSite")}
          </TextLink>
          <TextLink href={code} {...external} className="gap-2 [&_svg]:size-5">
            <GithubLogoIcon aria-hidden weight="fill" className="text-coral" />
            {labels("code")}
          </TextLink>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const t = useTranslations("projects");
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative py-20 md:py-24"
    >
      <div className="container-page">
        <SectionHeader
          num={sectionNumbers.projects}
          eyebrow={t("eyebrow")}
          title={t("title")}
          titleId="projects-title"
          intro={t("intro")}
        />
        <div className="reveal">
          <Carousel label={t("title")}>
            {keysOf(projectLinks).map((id) => (
              <ProjectCard key={id} id={id} />
            ))}
          </Carousel>
        </div>
      </div>
    </section>
  );
}
