# Full site build

Every page of jeewaeducation.lk is rebuilt in the approved "Route" design, **at the same URLs**, so existing Google rankings and shared links keep working.

## Pages (33)

| URL | What's on it |
|---|---|
| `/` | Route-map hero, 7-step journey, student stories, Australia support network, for parents, scholarships, events, booking form |
| `/about` | Who we are (with the 23-year correction), vision and mission, team photo, 13-step timeline, 3 leaders with messages, 11 managers, 19 team members, partner logos |
| `/destinations` | Six destination cards, quick comparison table (stacks on phones), how to choose (6 factors), FAQ, "Need help choosing?" |
| `/destinations/{australia, new-zealand, united-kingdom, canada, malaysia, singapore}` | Facts (intakes, duration, delivery, universities), why study there, entry requirements, scholarships, **searchable list of every partner institution** with CRICOS codes and links (66 / 11 / 30 / 25 / 3 / 4), About Jeewa, other destinations |
| `/services` | 5 services, 7-step journey, student stories, FAQ with alumni and branch figures |
| `/ielts-pte` | Why English matters, IELTS and PTE prep, course comparison, class schedules and upcoming tests, English requirements by country (6 tabs), registration form |
| `/scholarships` | Recent scholarship results and visa-grant cards, 8 partner scholarship programmes |
| `/students-in-australia` | Onshore services (Bupa, My Flight Zone, Potensure), Australian office directory, onshore request form |
| `/online-consultancy` | "What happens next" and the full consultation form |
| `/events` | Upcoming and past events (3 and 11 at the content date), date badges |
| `/events/{13 events}` | Date, time, place, poster, details, **a registration form specific to that event** (sends the event name), Event schema; past events show "This event has ended" |
| `/events/australian-education-roadshow` | About the AER, past editions gallery (6 editions, one tab each), 34 partnered universities |
| `/contact` | 4 Sri Lankan and 3 Australian offices (click-to-call, email, Google Maps link), enquiry form with preferred office |
| `/privacy`, `/terms` | Honest "being prepared" pages, because there is no approved legal text yet |
| 404 | Helpful page with links to destinations and contact |

## Built in

- **Content:** generated from the live site by `tools/build-site-data.py` into `site/src/content/generated/*.json`, plus editable copy in `site/src/content/site.ts`.
- **Forms:** front-end only. Fields have connected labels, specific error messages and focus moves to the first error. The thank-you screen says nothing was sent.
- **SEO:**
  - unique title, description and canonical URL on every page (this fixes the live site's "every page canonical = home" bug);
  - Open Graph tags;
  - `sitemap.xml` (32 URLs);
  - `robots.txt`;
  - JSON-LD: EducationalOrganization plus a LocalBusiness for each of the 7 offices, and an Event on each event page.
- **Cookie consent:** defaults to essential only. GA4, GTM and Meta Pixel load only after "Accept all", and only if their IDs are set.
- **Preview safety:** search indexing is off unless `NEXT_PUBLIC_SITE_INDEXABLE=true`, so test and preview deployments never appear in Google.

## QA (production build, 2026-11-27)

| Check | Result |
|---|---|
| All 33 pages at 1440px and 390px | HTTP 200, **no console errors, no horizontal scroll** (the test 404 URL returns 404, as it should) |
| axe (WCAG 2.2 AA) on every page at 390px, plus home at 1440px | **0 violations** after fixes |
| Lighthouse desktop, `/about` and `/destinations/australia` | Performance 99–100, Accessibility 100, Best Practices 100 |
| Lighthouse mobile, same pages | Performance 86–88, Accessibility 100, Best Practices 100. LCP 3.5–3.8 s in the slow-phone simulation (target 2.5 s; still open) |
| SEO score | 61–69, only because indexing is deliberately switched off for previews; it reaches 100 with `NEXT_PUBLIC_SITE_INDEXABLE=true` |

## New copy that needs approval

Headings and short lines written for the new layout (not on the live site):
- About: "Who we are"; intro "Making the world your stage since 2003."
- Destinations: intro "Compare six countries, then talk to a counsellor about the one that fits your goals and budget."; "Six things to weigh before you decide…"; partner list helper text; entry-requirements note "Your counsellor will confirm the exact requirements for your course."
- IELTS & PTE: "Why English opens doors, at university and at work"; "Class schedules and upcoming tests"; registration intro; the IELTS/PTE comparison table reworded slightly from the live table.
- Events: page intro; "Register for this event"; "This event has ended…".
- AER: "Meet universities without leaving Sri Lanka".
- Contact: hero line; Online consultancy: the three "What happens next" points.
- Privacy and Terms placeholder text.

## Still open

1. **Legal:** privacy policy and terms text (Sri Lanka PDPA No. 9 of 2022 and the Australian Privacy Act). Every form links to the privacy page.
2. **Confirm:** WhatsApp number, award wording, student-name spellings and Sri Lankan office hours (`audit/issues.md` §C).
3. **Achievement images:** not shown, because the image files spell "ACHIVEMENTS". New files are needed.
4. **Forms:** need a backend or CRM (for example email to the branch, or a CRM such as HubSpot or Zoho) once approved.
5. **Stock-looking images:** check licences, and get un-watermarked roadshow photos (`assets/SOURCES.md`).
6. **Mobile LCP:** reach < 2.5 s by loading below-the-fold JavaScript later and testing on a real mid-range Android phone.
