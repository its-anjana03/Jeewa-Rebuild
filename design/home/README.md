# Home page: improved Route direction

**Where it lives:** `site/src/app/page.tsx` (Next.js 16, Tailwind 4, Motion, Lenis). Recordings and stills of the production build are in `design/home/walk/`.

## Page order (each section answers a parent's next question)

| # | Section | Question it answers | Built from |
|---|---|---|---|
| 1 | **Hero: route map** | Where can my child study, and who is Jeewa? | Concept 1, improved |
| 2 | One clear path for everyone (7 steps, sticky) | How does it work? | Concept 3 |
| 3 | Our successful student stories | Has it worked for people like us? | Concept 2 |
| 4 | We don't stop when you get your visa (branch → Jeewa → Australian offices, onshore services, partner logos) | Who helps in Australia? | Concept 1 |
| 5 | **For parents: what to expect** | What about us as parents? | New |
| 6 | Popular scholarships for high achievers + visa grant strip | Can we get financial help? | New |
| 7 | Latest events (date badge, Register link) | When can we meet you? | New |
| 8 | **Start your journey today** (full booking form) | How do we start? | New |
| 9 | Footer: all 7 offices, menu, socials, legal | Where are you? | New |
| — | Phone: sticky "Book" + Call bar after the hero, hidden at the form | — | New |

## The 10 improvements from the review, and where each landed

1. **Real student at the end of the route:** Australia shows Punsara Sandali (visa granted on the first attempt, Curtin University, Perth). Countries without a published story show that country's real partner university logos.
2. **Phone first screen:** smaller headline, then the map strip with the route, then the arrival card, then swipeable destination chips. The sticky Book/Call bar appears once the hero buttons scroll away.
3. **No auto-cycling:** the route animates once on load, and then only when the visitor picks a destination. The map "camera" pans and zooms to frame Sri Lanka and the destination.
4. **Warmer:** lighter Jeewa blue at the top of the hero, deepening to the live navy. City photos stay in the chips; real student faces appear in the arrival card and the trust line. (Partner-university-only destinations have no student photos to show.)
5. **Clearer copy:** "66 partner universities & colleges", and a calm static trust line: "23 years · 7 branches · 8000+ students".
6. **Guided page order:** see the table above.
7. **For parents block:** every point restates published facts (dedicated counsellor, branch visits, Australian offices, since 2003), plus Jalitha's real quote about his parents.
8. **Accessibility:** destination chips are a proper tab set (arrow keys, Home, End), tap targets are at least 24px (most 44px), all text meets AA contrast, and labels and error messages are connected to form fields.
9. **Speed:** the dotted map went from a 536 KB SVG to a 19 KB WebP, the headline is visible from the first frame, the map is high priority, and there is no layout shift.
10. **WhatsApp and awards:** wired in but switched off (`whatsapp` and `showAwards` in `src/content/site.ts`) until management confirms the details.

## QA (production build)

| Check | Result |
|---|---|
| axe (WCAG 2.2 AA), desktop 1440 and phone 390 | **0 violations** |
| Lighthouse desktop | Performance **99**, Accessibility **100**, Best Practices **96**, LCP 0.9 s, CLS 0 |
| Lighthouse mobile (slow 4G, throttled CPU), 3 runs | Performance **84–90**, Accessibility **100**, Best Practices **96**, LCP 3.0–3.6 s (simulated), CLS 0 |
| SEO score | 63, **only because this concept build tells search engines not to index it**. Removing that tag on launch takes it to 100. |
| Horizontal scroll | None at 390px or 1440px |
| Console | No errors. The only 404s are links to pages not built yet (About, Destinations, Events and so on) |
| Booking form | Empty submit shows field errors and moves focus to the first one; a valid submit shows "Thank you" plus an on-screen note that nothing was sent |

**Not yet met:**
- **Mobile Lighthouse ≥ 90 with LCP < 2.5 s** in every run. Measured unthrottled, LCP is about 0.2 s. The simulated figure is driven by JavaScript run time on this shared test machine, and scores swing about ±5 between identical runs.
- **Next steps:** load the below-the-fold sections' JavaScript later, and test on a real mid-range Android phone over 4G.

## New copy that needs approval

These lines are new (not on the live site) and are listed for sign-off:
- Hero: "The leader in international education. For 23 years we have guided Sri Lankan students abroad, and our own offices in Brisbane, Melbourne and Perth look after them when they land."
- Hero label: "Choose where you'd like to study". Arrival card: "Partner universities in {country}".
- For parents: title, intro and the four points (all restate published facts).
- Journey intro: "Seven steps with a dedicated counsellor, and our Australian offices waiting when you land."
- Booking form: field labels, error messages, consent line, "Concept preview: this form isn't connected yet".

## Still open

- **Confirm:** WhatsApp number, award wording, the student-name spellings and Sri Lankan office hours (see `audit/issues.md` §C).
- **Not built yet:** the other pages, cookie consent with GA4, Meta Pixel and GTM slots, JSON-LD, sitemap and robots, and the step 4 effects list for approval.
