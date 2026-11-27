# Current site: design tokens and taste audit (jeewaeducation.lk)

Captured 2026-11-27 from the live CSS bundle (`/_next/static/chunks/*.css`) and full-page screenshots in `audit/before/`.
The `taste` skill was not installed in this session, so this audit was done by hand using the same structure (tokens, then what works and what doesn't).

## 1. Tokens in use on the live site

| Token | Value | Note |
|---|---|---|
| `--color-primary` | `#0041A3` (royal blue) | **Not in the logo.** Used for big full-bleed bands, buttons and the footer |
| `--color-secondary` | `#FF0330` (bright red) | **Not the logo red** (`#BF2125`). Eyebrow labels, stat numbers and CTAs. White text on it is 3.96:1 and red labels on the blue bands are 2.32:1, both below AA |
| `--color-accent` | `#006538` (green) | Close to the logo green (`#027341`) but rarely used |
| `--color-foreground` / heading | `#111A29` | |
| `--color-body` / muted-foreground | `#6F747D` | 4.7:1 on white: passes AA, but reads faint at the 14px used for body copy |
| `--color-muted` | `#F4F5F7` | |
| `--background-image-band` | radial gradient `#000814 → #000D3D → #002770 → #00399…` | The "spotlight" blue bands behind destinations, 7 steps, onshore, footer |
| Fonts | **Inter** (body), **DM Sans** (headings) | Self-hosted through `next/font` |
| `--radius-button` | `4.375rem` (pill) | |
| `--radius-image` / inner | `1.875rem` / `1.25rem` | |
| `--text-stat` | `3.75rem` | |

## 2. Colours sampled from the logo (`/images/jeewa/logo/header.png`)

| Role in logo | Hex | Where in the mark |
|---|---|---|
| Green | `#027341` | "Jeewa", the "E", top square, middle dot, top of the orbit |
| Red | `#BF2125` | "ucation", front square, top dot, bottom of the orbit |
| Purple | `#583287` | middle square, third dot, the "d" gradient, side of the orbit |
| Charcoal | `#3B3939` | underline rule |

The logo is green, red and purple. The site's look is blue and bright red, so the website and the logo read as two different brands.
Any new palette in Step 2 starts from the four logo values above.

## 3. What works (keep)

- **Real photography is strong.** A single consistent portrait shoot for ~35 staff, real office openings, real event crowds, real visa-grant cards. This is the most valuable trust asset and most competitors don't have it.
- **Clear information architecture.** The menu is short and maps to how students think (destinations → services → English tests → events → contact).
- **The 7-step "One Clear Path" journey** is a good idea and good copy.
- **Student stories with names, course and university** are specific and believable.
- **Partner university directories** on each destination page are thorough (25+ for Australia).
- **Real stats** exist in the page data (8000+, 7+, 6000+, 60+).

## 4. What doesn't work (change)

1. **Brand mismatch:** blue/bright-red theme vs a green/red/purple logo (see §2).
2. **Spotlight-blue bands everywhere.** Destinations, 7 steps, onshore, AER timeline, footer all use the same radial blue glow; the page feels like one long template, and sections are separated by colour rather than by content.
3. **All-caps hero headline over a busy Sydney skyline photo.** On a phone, "STUDY IN YOUR DREAM COUNTRY WITH JEEWA EDUCATION" fills the whole first screen; the white text sits on light sky in places.
4. **The hero is a generic stock-style city photo**, while Jeewa has genuine student and event photos that would carry more trust.
5. **Typography has no hierarchy beyond size.** Inter + DM Sans are near-identical sans-serifs, so the pairing adds no character. Eyebrow labels (red, tracked caps) on every section become noise.
6. **Decorative confetti** on the scholarships section overlaps the heading ("Popular Scholarships" is crossed by ribbons on desktop and mobile).
7. **Identical card treatment** everywhere (white rounded card, image, "Find More →").
8. **Very long pages on mobile:** home is 15,054px tall at 375px wide (about 18 phone screens). The About page lists ~35 staff at full card size.
9. **Timeline photos have bright blue letterbox bars baked into the image files** (about/`10.jpg`, `20-1.jpg` …).
10. **Leadership photos are low resolution** (`kolitha.jpg`, `collin.jpg` are 363×273) next to 1181×945 staff portraits.
