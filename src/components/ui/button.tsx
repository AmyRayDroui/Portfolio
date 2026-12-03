import type { ComponentProps } from "react";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border px-3 py-2 transition duration-300 ease-brand motion-safe:hover:-translate-y-px motion-safe:active:scale-[0.98] [&_svg]:size-5";

const variants = {
  primary: "border-transparent bg-coral text-on-coral hover:bg-coral-hover",
  ghost: "border-peach/25 bg-bg/40 text-peach hover:border-peach/45 hover:bg-peach/8",
};

type Props = ComponentProps<"a"> & { variant?: keyof typeof variants; size?: "md" | "sm" };

export function Button({ variant = "primary", size = "md", className = "", ...props }: Props) {
  return <a className={`${base} ${variants[variant]} ${size === "md" ? "button-md" : "button-sm"} ${className}`} {...props} />;
}

export const textLinkClass =
  "group/link inline-flex items-center gap-1 text-muted transition-colors duration-300 ease-brand hover:text-peach [&_svg]:size-4 [&_svg]:transition-transform [&_svg]:duration-500 [&_svg]:ease-brand";

/** Quiet text link with an optional trailing or leading icon. */
export function TextLink({ className = "", ...props }: ComponentProps<"a">) {
  return <a className={`${textLinkClass} ${className}`} {...props} />;
}
