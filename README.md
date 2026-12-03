# Portfolio

Personal portfolio of Amy Ray Droui, fullstack developer.
Live at https://amyraydroui.github.io/Portfolio/

## Stack

- Next.js (App Router) with TypeScript, exported as static HTML for GitHub Pages
- Tailwind CSS v4, with the Portfolio palette and type scale in `src/app/globals.css`
- next-intl for all text, loaded from `messages/en.json`
- Phosphor icons (`@phosphor-icons/react`) and filled monochrome tool logos from Simple Icons (`simple-icons`)
- Self hosted Manrope and Geist Mono fonts (`@fontsource-variable/*`)

## Editing the text

All copy on the site lives in **`messages/en.json`**, grouped by section (hero, about,
strengths, projects, process, experience, stack, FAQ, contact, footer, privacy, 404).
Message keys are type checked, so a typo in a component fails the build.

- Rich text tags: `<b>bold</b>`, `<email>…</email>`, `<phone>…</phone>`, `<github>…</github>`,
  `<linkedin>…</linkedin>`, and the values `{emailAddress}` and `{phoneNumber}`.
- Links, images, section numbers and icons live in `src/content/site.ts`, keyed by the same
  names as the messages (for example `newsExplorer` or `react`). A new project, job, strength or
  tool needs an entry in both files.
- To add a language later, add `messages/<locale>.json` and switch `src/i18n/request.ts`
  to next-intl routing.

## Scripts

```bash
npm run dev      # local dev server at http://localhost:3000
npm run build    # static export into out/ (served under /Portfolio)
npm run lint
npm run deploy   # build, then publish out/ to the gh-pages branch
```

## Structure

```
src/
  app/          layout, home page, privacy page, 404, global styles, favicon
  assets/       images (galaxy banner, photo, project screenshots, spaceship)
  components/   nav, logo, starfield, footer, sections/, ui/
  content/      site.ts — links, images and icons keyed to the messages
  i18n/         next-intl request config
  lib/          base path helper, rich text tags for messages
messages/       en.json — every piece of text on the site
public/         CV PDF, .nojekyll
```
