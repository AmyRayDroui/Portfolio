import Link from "next/link";
import { useTranslations } from "next-intl";
import { Logo } from "@/components/logo";
import { textLinkClass } from "@/components/ui/button";

export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  return (
    <footer className="pb-12 pt-10">
      <div className="container-page flex flex-wrap items-center justify-between gap-6">
        <Link href="/#top" aria-label={nav("brandLabel")}>
          <Logo className="h-7 w-auto" />
        </Link>
        <nav aria-label={nav("footerLabel")}>
          <ul className="caption-4 flex flex-wrap items-center gap-x-6 gap-y-3">
            <li className="caption-5 text-muted">{t("copyright", { year: String(new Date().getFullYear()) })}</li>
            <li><Link className={textLinkClass} href="/privacy/">{t("privacy")}</Link></li>
            <li><Link className={textLinkClass} href="/privacy/#terms">{t("terms")}</Link></li>
            <li><Link className={textLinkClass} href="/#top">{t("backToTop")}</Link></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
