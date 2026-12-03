import type { toolIcons } from "@/content/site";

/** A tool logo in the current text color: a Simple Icons path, or a filled Phosphor icon. */
export function ToolIcon({ icon, className = "" }: { icon: (typeof toolIcons)[keyof typeof toolIcons]; className?: string }) {
  if ("phosphor" in icon) {
    const Icon = icon.phosphor;
    return <Icon aria-hidden weight="fill" className={className} />;
  }
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d={icon.simple.path} />
    </svg>
  );
}
