# Jeewa Education: website redesign

A redesign concept for [jeewaeducation.lk](https://www.jeewaeducation.lk/), prepared by Jeewa Education marketing for management review. **Nothing here is live.** It needs management approval before it replaces the current site.

- **Direction:** "Route". A Jeewa-blue site whose hero is an interactive map from Sri Lanka to each study destination, ending at Jeewa's own offices in Brisbane, Melbourne and Perth.
- **Content:** real content only, taken from the live site (see `content/content.md`). Anything unconfirmed is marked `[CONFIRM]` or switched off in code.

## Run the site

Needs Node.js 20 or newer.

```bash
cd site
```

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000. For a production build: `npm run build`, then `npm start`.

## Edit content

All text, numbers, offices, events and student stories are in **`site/src/content/site.ts`**, so marketing can change copy without touching components. Two switches there:

- `whatsapp`: set it to the confirmed number (for example `"94778449993"`) to show WhatsApp buttons.
- `showAwards`: set it to `true` once management confirms the award wording.

Images live in `site/public/images/` (optimised WebP).

## Folders

| Folder | What's in it |
|---|---|
| `site/` | The Next.js 16 + Tailwind 4 site (Motion for animation, Lenis for smooth scrolling) |
| `PRODUCT.md` | Product brief: audience, purpose, brand rules, evidence |
| `content/` | `content.md`: every page of the live site, word for word. `corrections.md`: approved copy changes. `raw/`: per-page captures. |
| `audit/` | `issues.md`: problems found on the live site (SEO, legal, facts to confirm). `taste/`: design-token audit. `contact-sheet/`: thumbnails of all 498 original images. |
| `assets/` | `SOURCES.md` (source URL of every image), trimmed logo files, original logos |
| `design/` | Round 1 directions and style frames, round 2 interactive concepts, and the final home page notes with QA results |
| `tools/` | Scripts that crawled the live site, downloaded images and built `content.md` |

## Not included (kept out of the repo on purpose)

- **The 498 original images (160 MB).** `assets/SOURCES.md` lists every source URL, and `tools/images.py` downloads them again. The round 1 style frames in `design/style-frames/*.html` point to those originals, so they render without images until the originals are downloaded.
- **Full-page "before" screenshots and screen recordings.**

## Deploy (for example on Vercel)

1. Import this GitHub repository in Vercel and set **Root Directory** to `site`.
2. Leave the other settings at their defaults (framework: Next.js) and deploy. You get a private preview URL to share with management.
3. Only when management approves the launch, set these environment variables on the production deployment:
   - `NEXT_PUBLIC_SITE_INDEXABLE=true` lets Google index the site. Without it, every page is marked "noindex" and robots.txt blocks crawling.
   - Optional analytics IDs: `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_META_PIXEL_ID`. They load only after a visitor accepts cookies.
4. Point `www.jeewaeducation.lk` at the deployment. The URLs match the current site, so no redirects are needed.

Any Node.js host also works: `npm run build`, then `npm start`.

## Update content from the live site

`tools/build-site-data.py` regenerates `site/src/content/generated/*.json` and the images from a fresh capture of jeewaeducation.lk (see the script header). Hand-edited content lives in `site/src/content/site.ts`.

## Status

- **Full site built:** all 33 pages of jeewaeducation.lk. See `design/site-build.md` for the page list, QA results, new copy awaiting approval and open items.
- **Home page:** design notes in `design/home/README.md`.
- **Facts awaiting management:** `audit/issues.md` §C.
