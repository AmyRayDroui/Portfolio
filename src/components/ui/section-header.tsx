import { PlanetIcon } from "@phosphor-icons/react/ssr";
import type { ReactNode } from "react";

type Props = {
  num: string;
  eyebrow: string;
  title: string;
  titleId: string;
  intro?: ReactNode;
  /** heading-2 for full width sections, heading-3 for the sticky split layout. */
  size?: "2" | "3";
  className?: string;
};

export function Eyebrow({ num, label, className = "" }: { num: string; label: string; className?: string }) {
  return (
    <p className={`caption-1 mb-6 flex items-center gap-2 font-mono text-peach ${className}`}>
      <PlanetIcon weight="regular" className="size-5 text-coral" aria-hidden />
      <b className="font-semibold text-coral">{num}</b> {label}
    </p>
  );
}

export function SectionHeader({ num, eyebrow, title, titleId, intro, size = "2", className = "" }: Props) {
  return (
    <div className={`reveal mb-16 max-w-[680px] ${className}`}>
      <Eyebrow num={num} label={eyebrow} />
      <h2 id={titleId} className={`${size === "2" ? "heading-2" : "heading-3"} text-peach`}>
        {title}
      </h2>
      {intro && <p className="body-3 mt-4 text-muted">{intro}</p>}
    </div>
  );
}
