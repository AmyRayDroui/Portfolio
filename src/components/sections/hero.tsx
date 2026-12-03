import { useTranslations } from "next-intl";
import {
  CaretDoubleDownIcon,
  ClockIcon,
  EnvelopeSimpleIcon,
} from "@phosphor-icons/react/ssr";
import { Logo } from "@/components/logo";
import { LocalClock } from "@/components/local-clock";
import { Button } from "@/components/ui/button";
import { contact, mailtoWithSubject } from "@/content/site";
import galaxy from "@/assets/galaxy.jpg";
import galaxySmall from "@/assets/galaxy-sm.jpg";

const Dot = ({ className = "" }: { className?: string }) => (
  <span
    aria-hidden
    className={`size-1 rounded-full bg-peach/40 ${className}`}
  />
);

export function Hero() {
  const t = useTranslations("hero");
  const labels = useTranslations("labels");
  const meta = useTranslations("meta");
  const titleLines = t.raw("titleLines") as string[];

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh items-center overflow-hidden pb-40 pt-32"
    >
      {/* Galaxy banner from the original Portfolio, darkened for text contrast
          and faded into the page background at the bottom */}
      <div
        aria-hidden
        className="absolute inset-0 after:absolute after:inset-0 after:bg-night after:opacity-68"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- static export: plain srcset with two pre-sized files */}
        <img
          src={galaxy.src}
          srcSet={`${galaxySmall.src} 1200w, ${galaxy.src} 2400w`}
          sizes="100vw"
          alt=""
          width={galaxy.width}
          height={galaxy.height}
          fetchPriority="high"
          className="size-full object-cover object-bottom"
        />
      </div>
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 z-[1] h-64 bg-linear-to-b from-bg/0 via-bg/70 to-bg"
      />

      {/* Falling stars, as in the original Portfolio banner */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[2]">
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} className="star" />
        ))}
      </div>

      <div className="container-page relative z-[3]">
        <Logo animated className="mb-6 h-16 w-auto md:mb-8 md:h-24" />

        <p className="caption-1 mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-peach">
          <span className="inline-flex items-center gap-2">
            <span aria-hidden className="size-2 rounded-full bg-coral" />
            {t("role")}
          </span>
          <Dot className="max-md:hidden" />
          <span className="max-md:hidden">{t("scope")}</span>
          <Dot />
          <span className="inline-flex items-center gap-1.5">
            {meta("location")}
            <ClockIcon aria-hidden className="ml-1 size-4 text-coral" />
            <LocalClock
              timeZone={contact.timeZone}
              label={labels("localTimeLabel")}
            />
            <span aria-hidden>{labels("localTime")}</span>
          </span>
        </p>

        <h1 id="hero-title" className="heading-1 max-w-[760px] text-peach">
          {titleLines.map((line, i) => (
            <span key={line}>
              {i > 0 && " "}
              {line}
              {i < titleLines.length - 1 && <br className="max-md:hidden" />}
            </span>
          ))}
        </h1>
        <p className="body-3 mt-6 max-w-[680px] text-white">{t("subtitle")}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button href={mailtoWithSubject(labels("emailSubject"))}>
            <EnvelopeSimpleIcon aria-hidden />
            {labels("emailCta")}
          </Button>
        </div>
      </div>

      <a
        href="#about"
        aria-label={labels("scrollLabel")}
        className="caption-4 absolute bottom-8 left-1/2 z-[3] inline-flex -translate-x-1/2 flex-col items-center gap-1 text-peach transition-colors duration-300 ease-brand hover:text-coral"
      >
        <span className="font-mono">{labels("scroll")}</span>
        <CaretDoubleDownIcon
          aria-hidden
          className="size-5 motion-safe:animate-bob"
        />
      </a>
    </section>
  );
}
