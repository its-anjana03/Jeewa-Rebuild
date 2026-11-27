# Round 2: interactive hero concepts (Jeewa blue)

Feedback on round 1: *too plain, not modern or premium; needs smooth transitions and an interactive hero; use the exact Jeewa blue; use proper UI components that suit an education site and build trust; no AI slop.*

These three concepts are working pages in the real project (`site/`, Next.js 16 + Tailwind 4 + Motion + Lenis), not pictures. Each is a hero plus one section. Recordings and stills are in `design/concepts/motion/`.

**Shared system for all three**
- **Colour:** Jeewa blue `#0041A3` (exact live value) leads, with the live site's navy depth scale `#000814 → #000D3D → #002770 → #003994`. The logo red `#BF2125` is used for the main action only (the live `#FF0330` fails contrast); logo green `#027341` marks "visa granted".
- **Type:** Schibsted Grotesk (headlines; a news-grotesk with authority) + Figtree (body; very readable on phones).
- **Smooth scrolling:** Lenis, with an animated full-screen phone menu (circle reveal) and a header that turns from transparent to solid white on scroll.
- **Content:** only real content, photos and logos from jeewaeducation.lk. Student quotes are matched to the right student (verified against the live page HTML).
- **Reduced motion:** every animation turns off for visitors who ask their device for less motion.

| | Concept | The interactive idea | Components used (restyled in Jeewa blue) | Trust it builds |
|---|---|---|---|---|
| 1 | **Route** (`/concepts/route`) | A dotted world map. Pick a destination and the headline flips ("Study in **Australia**"), the route redraws from Sri Lanka, and the intakes and partner count update. Jeewa's Brisbane, Melbourne and Perth offices pulse in red. Next section: an animated-beam network, 4 Sri Lankan branches → Jeewa → 3 Australian offices, then the onshore services and a partner logo marquee. | Aceternity World Map + Container Text Flip, Magic UI Dotted Map, Animated Beam, Avatar Circles, Number Ticker, Marquee | "They're with you in Australia too." Matches your strongest point. |
| 2 | **Results Wall** (`/concepts/wall`) | A tilted 3D wall of the real "Visa Granted" cards and student photos drifting slowly, with a feed card where real results slide in one by one. Next section: stacked student portraits with each real story; the quote softly un-blurs. | Aceternity 3D Marquee + Animated Testimonials, Magic UI Animated List + Number Ticker | Social proof at a glance: faces, names, universities, scholarships. |
| 3 | **Cinema** (`/concepts/cinema`) | Full-screen real Jeewa photos (roadshows, events, office opening), changing with a wipe and slow zoom, with progress-bar controls. "Book a free consultation" expands into a form (name, +94/+61 mobile, destination) with validation and a thank-you state. On scroll the hero shrinks into a rounded card, and the 7-step journey follows as a sticky scroll with a photo per step. | Aceternity Images Slider + Sticky Scroll Reveal + Container Scroll, Motion layout animations | Real people and real events; feels established and premium. |

**My recommendation:** **Concept 1 (Route)** for the hero, combined with Concept 2's student stories and Concept 3's sticky 7-step journey further down the page. The route map is the one hero no other agent could copy, because only Jeewa has its own offices at the end of the route.

**Notes**
- **All motion here is a proposal.** Per the brief, the full effects list comes back for your approval in Step 4 before the real build.
- **Booking form:** front-end only; it says so on screen and sends nothing.
- **Awards** (Swinburne, Griffith, Deakin, UniSA) are in the data file but not shown yet, because they still need management confirmation.
- **Corrections:** frame A from round 1 had a quote attached to the wrong student (Rahul Jayathilleke's quote under Thiseni Sahasna's name). It's fixed, and every quote in these concepts was checked against the live HTML.
