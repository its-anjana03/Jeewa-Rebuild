# Current site issues: jeewaeducation.lk

Audited 2026-11-27 from a headless-browser crawl of all 33 sitemap pages plus `/privacy`, `/terms` and a test 404 (`audit/crawl-*.json`, screenshots in `audit/before/`).
Severity: **High** = costs leads, rankings or legal exposure now. **Med** = hurts trust or usability. **Low** = polish.

## A. SEO

| # | Sev | Issue | Evidence |
|---|---|---|---|
| A1 | **High** | **Every page declares the home page as its canonical URL.** `<link rel="canonical" href="https://jeewaeducation.lk">` is on /about, /contact, every destination and every event page. This tells Google that all inner pages are duplicates of the home page, so they may not be indexed or rank on their own. | Checked with curl on /about, /contact, /destinations/australia, /events/la-trobe-open-day |
| A2 | Med | 9 event pages have **no meta description** | /events/la-trobe-open-day, /jeewa-virtual-roadshow-2026, /jeewa-education-roadshow-2027, /curtin-openday, /rmit-open-day, /ecu-conversion-day, /griffith-university-open-day, /victoria-university-open-day, /australia-edu-fair-panadura-2026 |
| A3 | Med | **No structured data** (JSON-LD) on any page: no EducationalOrganization, no LocalBusiness for the 7 offices, no Event markup for events | 0 `application/ld+json` blocks found |
| A4 | Med | `/pages` ("All Pages – No pages available yet") is a leftover developer page, but it's **listed in the sitemap** and publicly reachable | sitemap.xml |
| A5 | Low | Both `jeewaeducation.lk` and `www.jeewaeducation.lk` return 200 with no redirect between them. The sitemap uses the bare domain while the site links to itself both ways | curl |
| A6 | Low | 404 page uses the home page `<title>` ("Jeewa Education \| Study in Your Dream Country") | /this-page-does-not-exist |
| A7 | Med | **353 of 652 images have no alt text** (54%), mostly university logos and photos on destination pages (e.g. Australia 80 of 86) | crawl |

## B. Legal and privacy

| # | Sev | Issue |
|---|---|---|
| B1 | **High** | **/privacy and /terms are placeholders** ("This page is coming next…"), yet the contact, consultation, IELTS and onshore forms ask users to tick "I agree that my submitted data is being collected and stored" with a link to that empty privacy page. Sri Lanka's Personal Data Protection Act (No. 9 of 2022) and the Australian Privacy Act both expect a real privacy notice. Needs legal text from management. |
| B2 | Low | No cookie notice on the .lk site. It's not strictly needed today (the only analytics script, Vercel Insights, fails to load, see G3), but it will be once GA4 or Meta Pixel are added. The .com.au site has one. |

## C. Content and fact inconsistencies (need confirmation)

| # | Item | .lk says | Elsewhere |
|---|---|---|---|
| C1 | Stats counters | Render as **"0+"** in the HTML until the scroll animation runs (anyone without JS, search engines, and screenshots see 0+). The real values are in the page data: **Students 8000+, Branches 7 +, Alumni 6000 +, Universities 60 +** (note the inconsistent spaces before "+"). | Branches 7 = 4 Sri Lanka + 3 Australia, which matches. **[CONFIRM: is 60+ universities current? The destination pages link to ~140 institutions.]** |
| C2 | Years | Home: "23 years of excellence since 2003". **But the "About Jeewa Education" paragraph on /about and on all six destination pages says "our legacy that marks 20 years"**, which is out of date on the .lk site itself. | .com.au: "23 years of Legacy of Trust" plus a "20th Anniversary Celebration" news item (2023, so that one is fine). Timeline: founded **December 2003**, incorporated **22 Jan 2004**. |
| C3 | Matara office | Footer lists Matara with no address, but **/contact does have it**: No. 320/15A, Anagarika Dharmapala Mw, Nupe, Matara · 041 222 9772 · 076 588 4940 · matara@jeewaeducation.lk | .com.au "Jeewa offices in Sri Lanka" omits Matara entirely |
| C4 | Kandy address | "483, First Floor, William Gopallawa Mawatha, Kandy" | .com.au: "483, William Gopallawa Mawatha, Kandy" (no floor) |
| C5 | Brisbane | "28/445, Upper Edward St, Spring Hill, QLD 4000", +61 450 527 737 **listed twice** (second slot probably meant to be a different number) | .com.au footer: "Suite 28, 7th Floor, 445 Upper Edward Street", Tel **07 3221 6062** and **0416 927 737** (not on .lk) |
| C6 | Melbourne email | info@jeewaeducation.com.au | .com.au: melbourne@jeewaeducation.com.au |
| C7 | Melbourne address | "Suite 9.05, Level 9, 365Little Collins St" (missing space) | |
| C8 | Student names | "Resandu Thilakarath**ne**", "Ash**ni** Attanayake" | .com.au: "Resandu Thilakarath**na**", "Ash**ini** Attanayake" **[CONFIRM spelling]** |
| C9 | Managing Director's message | .lk and .com.au show **different text** for Kolitha Fernando | Pick one |
| C10 | WhatsApp | **No WhatsApp link anywhere on the .lk site** | .com.au uses wa.me/61452127737 (Melbourne). **[CONFIRM: Sri Lankan WhatsApp number. Is it the hotline +94 77 844 9993?]** |
| C11 | Head-office email | jaec@sltnet.lk (an old SLT address) in the header/footer of every page, while each branch has an @jeewaeducation.lk address | **[CONFIRM which is primary]** |
| C12 | Sri Lanka link from .com.au | Main menu "Jeewa Education Sri Lanka" → **jaec.net** | Footer button → www.jeewaeducation.lk |
| C13 | .com.au footer | "Copyright © 2019" | |
| C14 | Scholarship grants carousel | Says "of 12" but files 3, 5 and 12 are missing from the sequence (1–15 with gaps). Only one grant image has alt text. | |
| C15 | Opening hours | **None on the .lk site.** .com.au has Mon–Fri 10:00–16:00 for Australia | **[CONFIRM Sri Lankan office hours]** |

## D. UX and content structure

| # | Sev | Issue |
|---|---|---|
| D1 | Med | About page "WHO WE ARE" button says **"MORE ABOUT AER"** but jumps to the company timeline (#story) |
| D2 | Med | Event "REGISTER NOW" buttons (e.g. La Trobe Open Day) go to the **generic /contact form**, so there is no event-specific registration and no way to know which event a lead came from |
| D3 | Med | "Published on: December 5, 2026" is shown on event cards for the **event date**, which is confusing |
| D4 | Med | /events shows only upcoming events. 11 past event pages (Future Voices, RMIT, Curtin, What's Next After A/L, etc.) are reachable only via the "Expired" filter, so their content is mostly hidden |
| D5 | Med | No WhatsApp button, even though WhatsApp is the main channel for Sri Lankan students and parents |
| D6 | Med | No opening hours and no Google Maps links (only embedded iframes, 7 of them on /contact, which are heavy on mobile data) |
| D7 | Low | Hero slide counter shows "03 / 03" with no visible controls; the three hero images cross-fade automatically |
| D8 | Low | Several partner/agency links carry **Google Ads click IDs** copied from the browser (`gclid=…`, `gbraid=…`) — Bupa, British Council IELTS, Ontario Tech, Windsor, Algoma, Swansea. They should be clean URLs. |

## E. Visual design (details in `audit/taste/taste.md`)

| # | Sev | Issue |
|---|---|---|
| E1 | **High** | **Site colours don't match the logo.** Site: royal blue `#0041A3` + bright red `#FF0330`. Logo: green `#027341`, red `#BF2125`, purple `#583287`. |
| E2 | Med | Same radial "spotlight blue" band repeated on ~6 sections per page and the footer; same white card everywhere |
| E3 | Med | Confetti graphic overlaps the "Popular Scholarships for High Achievers" heading (desktop and mobile) |
| E4 | Med | Hero uses a generic Sydney skyline; the real Jeewa photos (students, staff, events) are hidden further down |
| E5 | Med | Timeline photos on /about have **bright blue bars baked into the image files** |
| E6 | Low | Leadership photos are 363×273 (blurry when enlarged); staff portraits are 1181×945 |
| E7 | Low | Achievement images spell "**ACHIVEMENTS**" (typo baked into 4 images) |
| E8 | Low | Roadshow photos (`XY_MSIJ_*.jpg`) have a photographer's credit and phone number burnt into the bottom strip. Confirm usage rights, or ask for clean files |

## F. Accessibility

| # | Sev | Issue |
|---|---|---|
| F1 | Med | Red text/buttons `#FF0330`: white on red is **3.96:1** and red eyebrow labels on the blue bands are **2.32:1**, below the WCAG AA 4.5:1 for small text |
| F2 | Med | 353 images without alt (see A7) |
| F3 | Med | Tap targets under 44×44px: 19–60 per page at 375px (footer links, carousel dots, nav items). Mobile menu button is 40×40 and has no accessible name |
| F4 | Low | Home stats show "0+" to screen readers until animated (C1) |
| F5 | Low | Only one `prefers-reduced-motion` rule in the CSS; the hero cross-fade, carousels and counters don't appear to respect it **[verify in Step 6]** |

## G. Performance and mobile

| # | Sev | Issue |
|---|---|---|
| G1 | Med | Very large source images: hero `photo.jpg` 6.4 MB (4096×1790), CTA `raw1.jpg` 8 MB, destination thumbnails 3–4 MB PNGs (NZ image 4.4 MB, three copies). `next/image` resizes them on delivery, so visitors don't download the full files, but the first request for each size is slow and the WordPress library is 160 MB |
| G2 | Med | Home page is **15,054px tall on a 375px phone** (about 18 screens); About ~35 full-size staff cards |
| G3 | Low | `/_vercel/insights/script.js` returns **404 on every page** (console error on all 34 pages) |
| G4 | Info | No horizontal scroll at 375px on any page (good) |
| G5 | Info | **Lighthouse not run yet.** It wasn't part of this capture step; I'll run it on the live site alongside the new build in Step 6 so the numbers are compared under the same conditions. |

## H. Not verified

- External links (142 university and partner sites): this environment only allows the Jeewa hosts, so I could not check them for broken links.
- Images on jeewaeducation.com.au (hosted on img1.wsimg.com) were not downloaded; only its text was captured.
- Form submission behaviour on the live site (not tested, so no test leads were sent to Jeewa).
