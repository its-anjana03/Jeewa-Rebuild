# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router) + TypeScript + Tailwind CSS, matching the live site's framework. GSAP + ScrollTrigger + Lenis for approved motion only. Content in local data files shaped so they can later be swapped for the existing headless WordPress API. No original source code is available; rebuild from the live site and keep its URL paths. (Fixed by the master brief.)

## Users

- **Primary: Sri Lankan A/L school-leavers and their parents** (confirmed 2026-11-27). Parents are often the decision-makers and payers; they need to trust the agent with their child's future and money. Mostly visiting on phones over mobile data.
- Secondary: graduates applying for a Master's or PhD, who decide for themselves and care about scholarships and visa speed.
- Tertiary: Sri Lankan students already in Australia (onshore), looking for visa, health cover, travel and accommodation help.
- Internal: Jeewa management approve the concept; Jeewa marketing will edit the content.

## Product Purpose

Jeewa Education is an international education consultancy (Sri Lanka and Australia). The website turns a family's first interest into a **free consultation booking** (the one primary action, confirmed), and supports decisions about destination, course, university, scholarships and visas. Success = more qualified consultation requests, from visitors who already trust Jeewa before they speak to a counsellor.

## Positioning

What other agents cannot truthfully copy (all four confirmed by the user as things management would stand behind):

1. **23 years since 2003.** Founded December 2003 in Panadura as a sole proprietorship, family-led (Fernando family).
2. **Its own offices in Australia:** Brisbane, Melbourne, Perth. Support continues after the student lands (the "onshore advantage").
3. **Scholarship and visa results:** named students with 10–100% scholarships at named universities.
4. **University awards:** Swinburne Agent of the Decade (2022), Griffith Gold Agent (2023), Deakin Best Performing Agent (2016/17), UniSA recognition (2022). [FROM .com.au – CONFIRM wording with management]

## Operating Context

- 4 Sri Lankan branches (Battaramulla head office, Panadura, Kandy, Matara) + 3 Australian branches + Jeewa Campus International (Academic English, IELTS/PTE, pathways).
- Destinations offered: Australia (main focus), New Zealand, United Kingdom, Canada, Malaysia, Singapore.
- Rhythm of the business: intakes, open days, roadshows (Australian Education Roadshow / AER, Jeewa Virtual Roadshow), university events in Sri Lanka.
- Families typically talk to a named counsellor and visit a branch; testimonials thank counsellors by name.

## Capabilities and Constraints

- Real content only. No invented stats, testimonials, awards, partners, staff, quotes or prices; gaps become `[CONFIRM: …]` placeholders.
- Keep the logo exactly as it is. Palette: Jeewa blue `#0041A3` (live site) leads, with the logo's sampled colours.
- Forms: front-end validation only, no backend or CRM until approved; no personal data in URLs.
- Must keep the live URL paths (see `audit/README.md`).
- Approval gates: direction → full home mockup → design system → effects list → build.
- Every effect is proposed and approved before it is built; motion is calm and respects `prefers-reduced-motion`.
- Mobile first; low-data friendly.
- Open facts are listed in `audit/issues.md` §C (WhatsApp number, Sri Lankan opening hours, 60+ universities, student name spellings, MD message version, primary email).

## Brand Commitments

- Name: Jeewa Education. Line: "The Leader in International Education".
- Taglines in use: "Making the World Your Stage", "Where Ambition Meets Opportunity", "The Legacy of Trust in International Education", "Build Your Tomorrow with Jeewa Education", "23 years of excellence since 2003".
- Logo: `assets/original/site/logo/header.png` (colour) and `footer.png` (white). Logo colours: green `#027341`, red `#BF2125`, purple `#583287`, charcoal `#3B3939`.
- **Jeewa blue is a brand colour** (user instruction, 2026-11-27): use the exact blue of the live site, `#0041A3`, with its navy depth scale from the live site's band (`#000814`, `#000D3D`, `#002770`, `#003994`, `#0041A3`). It leads the palette, alongside the logo colours (red `#BF2125`, green `#027341`, purple `#583287`). The live site's bright red `#FF0330` is not carried over (white on it fails WCAG AA); the logo red takes its role.
- Feedback on the first three directions (2026-11-27): "too plain, not modern or premium". The site must feel premium and modern, with smooth transitions and an interactive hero, built from proven UI components (Magic UI, Aceternity) that suit an education brand and build trust, without generic AI-styled decoration.
- **Company age is "23 years"** everywhere. The live site's "our legacy that marks 20 years" is out of date and is corrected to 23 years (instruction from the user, 2026-11-27; see `content/corrections.md`).
- UI references the user named: Magic UI, Aceternity UI, 21st.dev. **Use selectively** (confirmed): borrow the strongest patterns (marquee, number ticker, bento layouts, text reveal, spotlight cards), restyled in the Jeewa brand, and avoid their default dark, neon or glowing look.

## Evidence on Hand

- 498 real images in `assets/original/` (see `assets/SOURCES.md`): consistent studio portraits of ~35 staff, office-opening and roadshow photos, 12 visa-grant/scholarship cards, partner university logos and campus photos, event posters.
- Real stats (from the live page data): Students 8000+, Branches 7+, Alumni 6000+, Universities 60+ [CONFIRM 60+].
- 10 named student stories with course and university (home and /services).
- Company timeline 2003–2025 (/about).
- Leadership messages from Sujeewa, Kolitha and Collin Fernando.
- Not available, and must not be invented: ratings or review counts, visa success rates, prices or fees, media coverage.

## Product Principles

1. **Proof before promise.** Real students, real staff and real results carry the persuasion; adjectives don't.
2. **A parent should feel safe on the first screen:** who Jeewa is, how long it has been doing this, and how to talk to a person.
3. **One clear next step.** Every page leads to the free consultation; WhatsApp and branch calls are the fallback.
4. **The journey doesn't end at the visa.** The Australian offices are a core part of the offer, not a footnote.
5. **Light on the phone.** Fast on mobile data, readable outdoors, with large tap targets.

## Accessibility & Inclusion

WCAG 2.2 AA. Parents may be older readers: body text ≥ 16px with comfortable line length; contrast AA minimum; tap targets ≥ 44px; `prefers-reduced-motion` respected; no horizontal scroll at 320px. English only for now; Sinhala and Tamil versions are a possible later phase, so layouts shouldn't depend on English word lengths.
