/** Prefixes a file in /public with the GitHub Pages base path (/Portfolio in production). */
export const withBase = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/${path.replace(/^\//, "")}`;
