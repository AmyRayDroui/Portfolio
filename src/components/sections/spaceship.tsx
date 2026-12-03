"use client";

import { useEffect, useRef, useState } from "react";
import ship from "@/assets/spaceship.svg";

/** The Portfolio spaceship flies behind Experience. It loads (and so launches) on first view, desktop only.
 *  Shifted left and down, and the trail fades out toward its start, so it never ends in a hard cut
 *  (the image stretches with the section, so on wide screens the trail end would otherwise show). */
export function Spaceship() {
  const ref = useRef<HTMLImageElement>(null);
  const [src, setSrc] = useState<string>();

  useEffect(() => {
    const section = ref.current?.parentElement;
    if (!section || !window.matchMedia("(min-width: 1024px)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSrc(ship.src);
        observer.disconnect();
      },
      { threshold: 0.25 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    // eslint-disable-next-line @next/next/no-img-element -- an animated SVG has to load as a plain image
    <img
      ref={ref}
      src={src}
      alt=""
      aria-hidden
      className={`pointer-events-none absolute -left-[14%] top-[12%] z-0 size-full object-fill opacity-40 mask-[linear-gradient(to_top_right,transparent_12%,black_50%)] max-lg:hidden ${src ? "" : "invisible"}`}
    />
  );
}
