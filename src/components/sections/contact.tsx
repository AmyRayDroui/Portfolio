import { useTranslations } from "next-intl";
import { EnvelopeSimpleIcon, FileArrowDownIcon, GithubLogoIcon, LinkedinLogoIcon, PhoneIcon } from "@phosphor-icons/react/ssr";
import { Button, TextLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/section-header";
import { withBase } from "@/lib/base-path";
import { contact, mailtoWithSubject, sectionNumbers } from "@/content/site";
import galaxy from "@/assets/galaxy.jpg";
import galaxySmall from "@/assets/galaxy-sm.jpg";

export function Contact() {
  const t = useTranslations("contact");
  const labels = useTranslations("labels");
  const external = { target: "_blank", rel: "noopener" };
  const linkClass = "text-peach hover:text-coral";

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-20 md:py-24">
      <div className="container-page">
        <div className="reveal relative isolate overflow-hidden rounded-3xl border border-peach/15 px-6 pb-24 pt-16 text-center md:px-16 md:pb-40 md:pt-24">
          {/* Back under the galaxy */}
          <div aria-hidden className="absolute inset-0 -z-10 after:absolute after:inset-0 after:bg-night after:opacity-66">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export: plain srcset with two pre-sized files */}
            <img
              src={galaxySmall.src}
              srcSet={`${galaxySmall.src} 1200w, ${galaxy.src} 2400w`}
              sizes="(min-width: 1184px) 1120px, 100vw"
              alt=""
              width={galaxySmall.width}
              height={galaxySmall.height}
              loading="lazy"
              className="size-full object-cover object-bottom"
            />
          </div>

          <div className="relative mx-auto max-w-[680px]">
            <Eyebrow num={sectionNumbers.contact} label={t("eyebrow")} className="justify-center text-peach" />
            <h2 id="contact-title" className="heading-2 text-peach">{t("title")}</h2>
            <p className="body-3 mt-4 text-white">{t("text")}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button href={mailtoWithSubject(labels("emailSubject"))}>
                <EnvelopeSimpleIcon aria-hidden />
                {labels("emailCta")}
              </Button>
              <Button href={withBase(contact.cvFile)} variant="ghost" download>
                <FileArrowDownIcon aria-hidden />
                {labels("downloadCv")}
              </Button>
            </div>
            <div className="body-5 mt-10 flex flex-wrap justify-center gap-x-8 gap-y-4">
              <TextLink href={contact.phoneHref} className={linkClass}>
                <PhoneIcon aria-hidden />
                {contact.phoneDisplay}
              </TextLink>
              <TextLink href={contact.linkedin} {...external} className={linkClass}>
                <LinkedinLogoIcon aria-hidden />
                LinkedIn
              </TextLink>
              <TextLink href={contact.github} {...external} className={linkClass}>
                <GithubLogoIcon aria-hidden />
                GitHub
              </TextLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
