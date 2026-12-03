"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

/** Image with a soft skeleton pulse until it has loaded. */
export function Media({ className = "", imgClassName = "", ...props }: ImageProps & { imgClassName?: string }) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  // The static HTML can finish loading the image before React hydrates.
  useEffect(() => {
    if (ref.current?.complete) setLoaded(true);
  }, []);

  return (
    <div className={`relative overflow-hidden bg-surface-2 ${className}`}>
      {!loaded && <span aria-hidden className="absolute inset-0 animate-skeleton bg-surface-3" />}
      <Image
        ref={ref}
        {...props}
        alt={props.alt}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`relative size-full object-cover transition duration-500 ease-brand ${loaded ? "opacity-100" : "opacity-0"} ${imgClassName}`}
      />
    </div>
  );
}
