import type { Metadata } from "next";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowLeftIcon } from "@phosphor-icons/react/ssr";
import { Logo } from "@/components/logo";
import messages from "../../messages/en.json";

// not-found has no generateMetadata, so the title is read from the messages file directly.
export const metadata: Metadata = { title: messages.notFound.title, robots: { index: false } };

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <main id="main" className="grid min-h-svh place-items-center px-4 py-12 text-center">
      <div>
        <Logo className="mx-auto mb-6 h-12 w-auto" />
        <p className="caption-3 mb-4 text-coral">{t("code")}</p>
        <h1 className="heading-2 mx-auto max-w-[680px]">{t("heading")}</h1>
        <p className="body-3 mx-auto mt-4 max-w-[480px] text-muted">{t("text")}</p>
        <Link
          href="/"
          className="button-md mt-8 inline-flex items-center gap-2 rounded-lg bg-coral px-3 py-2 text-on-coral transition duration-300 ease-brand hover:bg-coral-hover [&_svg]:size-5"
        >
          <ArrowLeftIcon aria-hidden />
          {t("back")}
        </Link>
      </div>
    </main>
  );
}
