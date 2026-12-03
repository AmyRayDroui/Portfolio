"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";

/**
 * Horizontal scroll-snap carousel. Touch swipe and trackpad scroll work
 * natively; mouse drag is added on top. The arrows and dots scroll the track,
 * and the active dot follows the scroll.
 */
export function Carousel({ children, label }: { children: ReactNode; label: string }) {
  const t = useTranslations("labels.carousel");
  const slides = Children.toArray(children);
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const dragged = useRef(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          activeRef.current = Number((e.target as HTMLElement).dataset.index);
          setActive(activeRef.current);
        }
      },
      { root: el, threshold: 0.6 },
    );
    for (const child of el.children) io.observe(child);
    return () => io.disconnect();
  }, []);

  const goTo = (i: number) => {
    const el = track.current;
    const target = el?.children[i] as HTMLElement | undefined;
    if (!el || !target) return;
    el.scrollTo({ left: target.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };

  // Mouse drag: follow the pointer with snapping off, then settle on the
  // next or previous slide once the drag passes a small threshold.
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = track.current;
    if (!el || e.pointerType !== "mouse" || e.button !== 0) return;
    const startX = e.clientX;
    const startScroll = el.scrollLeft;
    const startIndex = activeRef.current;
    dragged.current = false;

    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      if (!dragged.current && Math.abs(dx) < 5) return;
      dragged.current = true;
      el.dataset.dragging = "true";
      el.scrollLeft = startScroll - dx;
    };
    const up = (ev: PointerEvent) => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      if (!dragged.current) return;
      const dx = ev.clientX - startX;
      const step = Math.abs(dx) > Math.min(80, el.clientWidth / 6) ? (dx < 0 ? 1 : -1) : 0;
      el.dataset.dragging = "false";
      goTo(Math.max(0, Math.min(slides.length - 1, startIndex + step)));
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  const arrow =
    "inline-flex size-11 items-center justify-center rounded-full border border-peach/25 bg-bg/40 text-peach transition duration-300 ease-brand hover:border-coral/60 hover:text-coral disabled:pointer-events-none disabled:opacity-30 [&_svg]:size-5";

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        ref={track}
        tabIndex={0}
        className="-mt-2 flex cursor-grab snap-x snap-mandatory gap-8 overflow-x-auto overscroll-x-contain scroll-smooth pt-2 select-none [scrollbar-width:none] data-[dragging=true]:cursor-grabbing data-[dragging=true]:snap-none data-[dragging=true]:scroll-auto [&::-webkit-scrollbar]:hidden"
        onPointerDown={onPointerDown}
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={(e) => {
          // A drag that ends over a link should not open it
          if (dragged.current) {
            e.preventDefault();
            e.stopPropagation();
            dragged.current = false;
          }
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); goTo(Math.min(active + 1, slides.length - 1)); }
          if (e.key === "ArrowLeft") { e.preventDefault(); goTo(Math.max(active - 1, 0)); }
        }}
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            data-index={i}
            role="group"
            aria-roledescription="slide"
            aria-label={t("slide", { n: i + 1, total: slides.length })}
            inert={i !== active}
            className="w-full shrink-0 snap-start"
          >
            {slide}
          </div>
        ))}
      </div>

      <div className="mt-10 flex items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={t("goTo", { n: i + 1 })}
              aria-current={i === active}
              onClick={() => goTo(i)}
              className="group grid h-6 place-items-center"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-500 ease-brand ${
                  i === active ? "w-8 bg-coral" : "w-1.5 bg-peach/30 group-hover:bg-peach/60"
                }`}
              />
            </button>
          ))}
        </div>
        <div className="flex gap-3">
          <button type="button" aria-label={t("previous")} disabled={active === 0} onClick={() => goTo(active - 1)} className={arrow}>
            <CaretLeftIcon aria-hidden weight="bold" />
          </button>
          <button
            type="button"
            aria-label={t("next")}
            disabled={active === slides.length - 1}
            onClick={() => goTo(active + 1)}
            className={arrow}
          >
            <CaretRightIcon aria-hidden weight="bold" />
          </button>
        </div>
      </div>
    </div>
  );
}
