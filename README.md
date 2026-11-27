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

## Status

See `design/home/README.md` for the latest QA results, and `audit/issues.md` §C for facts waiting on management.
