"use client";

import { useEffect, useRef, useState } from "react";
import { EnvelopeSimpleIcon } from "@phosphor-icons/react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import { mailtoWithSubject, sectionNumbers } from "@/content/site";

const DESKTOP_LINKS = ["about", "strengths", "projects", "experience", "stack", "faq"] as const;
const MENU_LINKS = [...DESKTOP_LINKS, "contact"] as const;

export function Nav() {
  const t = useTranslations("nav");
  const labels = useTranslations("labels");
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Highlight the section in the middle of the screen.
  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    MENU_LINKS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });
    return () => spy.disconnect();
  }, []);

  // Lock scroll, close on Escape and on wide screens while the menu is open.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector("a")?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 880px)");
    const onWide = (e: MediaQueryListEvent) => e.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-4 top-4 z-50 min-[880px]:left-1/2 min-[880px]:right-auto min-[880px]:w-max min-[880px]:-translate-x-1/2">
        <nav
          aria-label={t("mainLabel")}
          className="flex items-center justify-between gap-6 rounded-2xl border border-peach/12 bg-bg/60 p-2 pl-4 backdrop-blur-lg backdrop-saturate-[1.4]"
        >
          <a href="#top" aria-label={t("brandLabel")} className="inline-flex transition-transform duration-500 ease-brand motion-safe:hover:-translate-y-px">
            <Logo className="h-6 w-auto" />
          </a>
          <ul className="body-5 hidden items-center gap-1 min-[880px]:flex">
            {DESKTOP_LINKS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={current === id ? "true" : undefined}
                  className="rounded-lg px-3 py-1 text-muted transition-colors duration-300 ease-brand hover:bg-peach/6 hover:text-peach aria-[current=true]:bg-peach/10 aria-[current=true]:text-peach"
                >
                  {t(`links.${id}`)}
                </a>
              </li>
            ))}
          </ul>
          <Button href="#contact" size="sm" className="max-[879px]:hidden">
            {t("contact")}
          </Button>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("closeMenu") : t("openMenu")}
            onClick={() => setOpen((o) => !o)}
            className="relative size-10 rounded-lg text-peach transition-colors duration-300 ease-brand hover:bg-peach/8 min-[880px]:hidden"
          >
            {[0, 1].map((i) => (
              <span
                key={i}
                className={`absolute left-3 top-[calc(50%-1px)] h-0.5 w-4 rounded-full bg-current transition-transform duration-500 ease-brand ${
                  open ? (i ? "-rotate-45" : "rotate-45") : i ? "translate-y-1" : "-translate-y-1"
                }`}
              />
            ))}
          </button>
        </nav>
      </header>

      <div
        id="mobile-menu"
        ref={menuRef}
        data-open={open}
        aria-hidden={!open}
        inert={!open}
        onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-bg/92 px-6 pb-8 pt-24 backdrop-blur-xl transition-opacity duration-500 ease-brand min-[880px]:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ul className="heading-4 flex flex-col gap-2">
          {MENU_LINKS.map((id, i) => (
            <li key={id} className="menu-item" style={{ transitionDelay: open ? `${Math.min(i * 60, 400)}ms` : "0ms" }}>
              <a
                href={`#${id}`}
                aria-current={current === id ? "true" : undefined}
                className="flex items-baseline gap-4 py-2 text-muted transition-colors duration-300 ease-brand hover:text-peach aria-[current=true]:text-peach"
              >
                <span className="caption-4 font-mono text-coral">{sectionNumbers[id]}</span>
                {t(`links.${id}`)}
              </a>
            </li>
          ))}
        </ul>
        <Button href={mailtoWithSubject(labels("emailSubject"))} className="w-full">
          <EnvelopeSimpleIcon aria-hidden />
          {labels("emailCta")}
        </Button>
      </div>
    </>
  );
}
