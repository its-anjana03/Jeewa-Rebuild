# Step 1: capture of jeewaeducation.lk (2026-11-27)

## Pages captured (34)

All pages in the sitemap, plus `/privacy`, `/terms` and a test 404. Each one has a full-page screenshot at 375px and 1440px in `before/` (`<page>--375.png`, `<page>--1440.png`).

| Group | Pages |
|---|---|
| Core (9) | `/`, `/about`, `/services`, `/ielts-pte`, `/scholarships`, `/students-in-australia`, `/online-consultancy`, `/contact`, `/events` |
| Destinations (7) | `/destinations`, `/destinations/australia`, `/new-zealand`, `/united-kingdom`, `/canada`, `/malaysia`, `/singapore` |
| Events (14) | `/events/australian-education-roadshow` (AER, in main menu), `jeewa-education-roadshow-2027`, `jeewa-virtual-roadshow-2026`, `la-trobe-open-day`, `rmit-open-day`, `curtin-openday`, `ecu-conversion-day`, `griffith-university-open-day`, `victoria-university-open-day`, `university-of-canberra-open-day`, `international-student-summit`, `future-voices`, `australia-edu-fair-panadura-2026`, `whats-next-after-al` |
| Legal and system (4) | `/privacy` (placeholder), `/terms` (placeholder), `/pages` (leftover dev page), 404 |

9 + 7 + 14 + 4 = 34. Every page returned HTTP 200 (the test 404 returned 404).

## Files

| Path | What |
|---|---|
| `before/` | 68 full-page screenshots (375 + 1440) |
| `contact-sheet/` | Every downloaded image as thumbnails, grouped (11 sheets) |
| `issues.md` | Problems found, by severity, with the facts that need confirming |
| `taste/taste.md` | Current design tokens, logo colours, what works and what doesn't |
| `crawl-*.json` | Raw crawl data: titles, meta, links, images, alt text, console errors, tap-target counts |
| `../content/content.md` | Every page's text in order (single source of truth for the redesign) |
| `../content/raw/` | Raw rendered HTML + extracted text per page |
| `../content/raw-com-au/` | Text, links and screenshot of the .com.au home page (reference only) |
| `../assets/original/` | 498 downloaded images (`site/` = Next.js bundle, `wp/` = WordPress uploads) |
| `../assets/SOURCES.md` | Source URL, size and pages for every image |
