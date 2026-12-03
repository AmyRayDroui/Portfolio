/** Prefixes a file in /public with the base path (/Portfolio on GitHub Pages, empty on Vercel). */
export const withBase = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/${path.replace(/^\//, "")}`;
