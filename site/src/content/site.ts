/**
 * Content for the redesign concepts. Every string is copied from the live site
 * (content/content.md) unless marked otherwise. Items marked `confirm` need
 * management sign-off before publishing.
 */
import partners from "../content-partners.json";
import destPartnersJson from "../content-dest-partners.json";

export { partners };

export const contact = {
  headOfficePhone: { label: "011 288 9232", href: "tel:+94112889232" },
  hotline: { label: "077 844 9993", href: "tel:+94778449993" },
  email: { label: "jaec@sltnet.lk", href: "mailto:jaec@sltnet.lk" },
};

export const nav = [
  { label: "About", href: "/about" },
  { label: "Destinations", href: "/destinations" },
  { label: "Services", href: "/services" },
  { label: "IELTS & PTE", href: "/ielts-pte" },
  { label: "AER", href: "/events/australian-education-roadshow" },
  { label: "Events", href: "/events" },
  { label: "Contact", href: "/contact" },
];

export const stats = [
  { value: 8000, suffix: "+", label: "Students" },
  { value: 7, suffix: "", label: "Branches" },
  { value: 6000, suffix: "+", label: "Alumni" },
  { value: 60, suffix: "+", label: "Universities", confirm: true },
];

/** Coordinates are public city locations, used only to draw the map. */
export const origin = { name: "Sri Lanka", city: "Battaramulla", lat: 6.9, lng: 79.92 };

export type Destination = {
  slug: string;
  name: string;
  image: string;
  pitch: string;
  intakes: string;
  duration: string;
  partners: number;
  cities: { name: string; lat: number; lng: number; office?: boolean }[];
};

export const destinations: Destination[] = [
  {
    slug: "australia",
    name: "Australia",
    image: "/images/dest/australia.webp",
    pitch: "Studying in Australia becomes easier with Jeewa’s trusted onshore guarantees.",
    intakes: "February, July, November",
    duration: "Up to 4 years",
    partners: 66,
    cities: [
      { name: "Brisbane", lat: -27.47, lng: 153.03, office: true },
      { name: "Melbourne", lat: -37.81, lng: 144.96, office: true },
      { name: "Perth", lat: -31.95, lng: 115.86, office: true },
    ],
  },
  {
    slug: "new-zealand",
    name: "New Zealand",
    image: "/images/dest/new-zealand.webp",
    pitch: "High-quality teaching, a strong quality of life, and recognised strengths in environmental science and nursing.",
    intakes: "February, July",
    duration: "Up to 3 years",
    partners: 11,
    cities: [{ name: "Auckland", lat: -36.85, lng: 174.76 }],
  },
  {
    slug: "united-kingdom",
    name: "United Kingdom",
    image: "/images/dest/united-kingdom.webp",
    pitch: "One-year master’s degrees, globally recognised qualifications, and strong programmes in finance, law, and data science.",
    intakes: "January, September",
    duration: "1–3 years",
    partners: 30,
    cities: [{ name: "London", lat: 51.5, lng: -0.12 }],
  },
  {
    slug: "canada",
    name: "Canada",
    image: "/images/dest/canada.webp",
    pitch: "Globally ranked universities with co-op placements and a clear post-study work pathway.",
    intakes: "January, September",
    duration: "Up to 4 years",
    partners: 25,
    cities: [{ name: "Toronto", lat: 43.65, lng: -79.38 }],
  },
  {
    slug: "malaysia",
    name: "Malaysia",
    image: "/images/dest/malaysia.webp",
    pitch: "A cost-effective option with twinning programmes into Australia and the UK.",
    intakes: "Multiple",
    duration: "1–4 years",
    partners: 3,
    cities: [{ name: "Kuala Lumpur", lat: 3.14, lng: 101.69 }],
  },
  {
    slug: "singapore",
    name: "Singapore",
    image: "/images/dest/singapore.webp",
    pitch: "A global hub close to home, with strong programmes in logistics, hospitality, and IT.",
    intakes: "Rolling",
    duration: "1–4 years",
    partners: 4,
    cities: [{ name: "Singapore", lat: 1.35, lng: 103.82 }],
  },
];

export const branches = {
  sriLanka: ["Battaramulla", "Panadura", "Kandy", "Matara"],
  australia: ["Brisbane", "Melbourne", "Perth"],
};

/** Student stories: quote, detail, name and course exactly as on the live home page. */
export const stories = [
  {
    name: "Punsara Sandali",
    course: "Master of Predictive Analytics · Curtin University",
    quote: "I had a great experience with Jeewa Education and successfully obtained my Australian student visa on the first attempt for my Master's Program.",
    detail: "A special thanks to Navindi Nishara for her guidance throughout the entire process, from the university application and GS preparation to all the visa related documentation.",
    image: "/images/people/punsara.webp",
  },
  {
    name: "Darshika Wijesena",
    course: "Master of Finance and Business Analytics · Adelaide University",
    quote: "I received my university offer within just 10 days, and my student visa was granted within one month of the lodging date.",
    detail: "A special mention to Mr. Fernando, who personally went through all my visa documents multiple times and made everything clear, ensuring everything was accurate and well-prepared.",
    image: "/images/people/darshika.webp",
  },
  {
    name: "Thiseni Sahasna",
    course: "Bachelor of Engineering (Honours) - Final 02 years · Curtin University",
    quote: "Thank you to Jeewa Education for their excellent support throughout my visa application process.",
    detail: "A special thanks to Ms. Dimuthu for her guidance, professionalism, and constant support from the beginning until the end.",
    image: "/images/people/thiseni.webp",
  },
  {
    name: "Vinuli Perera",
    course: "Master of International Relations · Flinders University",
    quote: "Jeewa Education provided clear guidance, making a stressful experience feel simple and well-organized.",
    detail: "Especially thank you to Ms. Sanduni for her exceptional support and dedication. Thanks to her efficient assistance, my student visa was granted within just one month.",
    image: "/images/people/vinuli.webp",
  },
  {
    name: "Jalitha Piyuman",
    course: "Bachelor of Engineering (Honours) Major In Civil and Construction Engineering · Curtin University",
    quote: "Very good place, me and my parents only visit them 4 times to get my student visa for Australia.",
    detail: "All the staff members and owner of this education center was very friendly towards us. They explains everything in detail and i was able to contact my agent for any detail.",
    image: "/images/people/jalitha.webp",
  },
  {
    name: "Rahul Jayathilleke",
    course: "Master of Social Work · Griffith University",
    quote: "It was such an exciting and almost unbelievable moment.",
    detail: "I am genuinely impressed by the professionalism, dedication, guidance, and continuous support provided by the entire Jeewa Education team.",
    image: "/images/people/rahul.webp",
  },
  {
    name: "Shashen Thenuja",
    course: "Master of Artificial Intelligence · RMIT University",
    quote: "I had an excellent experience with Jeewa Education Battaramulla.",
    detail: "A special thank you to Ms. Kawshalya Dissanayake, who managed my university enrollment and student visa application.",
    image: "/images/people/shashen.webp",
  },
];

/** Scholarship results. `source: "com.au"` items come from jeewaeducation.com.au and need confirming. */
export const scholarships = [
  { name: "Madushika Ramanayake", award: "100% scholarship", course: "Doctor of Philosophy", uni: "Deakin University" },
  { name: "Resandu Thilakarathne", award: "100% scholarship", course: "Bachelor of Commerce", uni: "Deakin University" },
  { name: "Savinya Sewmindhi", award: "AUD 10,000 scholarship", course: "Master of Data Science", uni: "University of Western Australia" },
  { name: "Ashni Attanayake", award: "50% scholarship", course: "Bachelor of Laws", uni: "Australian Catholic University" },
  { name: "Hettiarachchige Lesandu Linal", award: "50% scholarship", course: "", uni: "La Trobe University", source: "com.au" },
  { name: "Lakshitha Nadeesh", award: "30% scholarship", course: "", uni: "Swinburne University", source: "com.au" },
  { name: "Akila Bandara", award: "30% scholarship", course: "", uni: "University of Adelaide", source: "com.au" },
  { name: "Lakvidu Praveen", award: "25% scholarship", course: "", uni: "Curtin University", source: "com.au" },
];

export const grantCards = [1, 2, 4, 6, 7, 8, 9, 10, 11, 13, 14, 15].map((n) => `/images/grants/${n}.webp`);

export const steps = [
  { title: "Profile & planning", text: "Understand your goals, budget and best-fit study options with a dedicated counsellor." },
  { title: "Course & university", text: "Compare destinations, courses, institutions, intakes and scholarship opportunities." },
  { title: "Application & offer", text: "Build your document checklist, prepare applications and stay informed as offers progress." },
  { title: "Visa preparation", text: "Comprehensive document check and lodging support." },
  { title: "Travel planning", text: "Get practical briefings, discounted air ticket support and clear arrival guidance." },
  { title: "Airport & accommodation", text: "Request airport pickup assistance and help finding a place to call home." },
  { title: "Onshore community", text: "Direct support from our offices in Brisbane, Melbourne, and Perth." },
];

export const onshore = [
  { brand: "Bupa", title: "Overseas Student Health Cover", image: "/images/onshore/bupa.webp" },
  { brand: "My Flight Zone", title: "Official Travel Agent", image: "/images/onshore/flight.webp", logo: "/images/onshore/flight-logo.webp" },
  { brand: "Potensure", title: "Accommodation & Airport Pickups", image: "/images/onshore/potensure.webp", logo: "/images/onshore/potensure-logo.webp" },
];

/** From jeewaeducation.com.au, awaiting management confirmation. */
export const awards = [
  { org: "Swinburne University", title: "Agent of the Decade (Sri Lanka)", year: "2022" },
  { org: "Griffith University", title: "Gold Agent (Sri Lanka)", year: "2023" },
  { org: "Deakin University", title: "Best Performing Agent (Sri Lanka)", year: "2016/17" },
  { org: "UniSA", title: "Recognition of contribution to international education", year: "2022" },
];

export const destPartners = destPartnersJson as Record<string, { name: string; src: string; href: string }[]>;

/** Set to a number like "94778449993" once management confirms Jeewa's WhatsApp line. Until then no WhatsApp button is shown. */
export const whatsapp: string | null = null;

/** Turn on once management confirms the award wording (see audit/issues.md). */
export const showAwards = false;

/** The real student shown at the end of each route. Only Australia has published stories so far. */
export const arrivalStory: Record<string, { name: string; line: string; where: string; image: string } | undefined> = {
  australia: { name: "Punsara Sandali", line: "Visa granted on the first attempt", where: "Master of Predictive Analytics · Curtin University, Perth", image: "/images/people/punsara.webp" },
};

export const events = [
  { slug: "la-trobe-open-day", title: "La Trobe Open Day", day: "27", month: "Nov", weekday: "Fri", time: "3:00 pm", place: "Jeewa Education Battaramulla", image: "/images/events/la-trobe-open-day.webp" },
  { slug: "jeewa-virtual-roadshow-2026", title: "Jeewa Virtual Roadshow 2026", day: "05", month: "Dec", weekday: "Sat", time: "12:00 pm", place: "Jeewa Education (online)", image: "/images/events/jeewa-virtual-roadshow-2026.webp" },
  { slug: "jeewa-education-roadshow-2027", title: "Jeewa Education Roadshow 2027", day: "19", month: "Feb", weekday: "Fri", time: "", place: "Colombo", image: "/images/events/jeewa-education-roadshow-2027.webp" },
];

export const offices = {
  sriLanka: [
    { name: "Jeewa Battaramulla", note: "Head office", address: "201, Main Street, Battaramulla, Sri Lanka", email: "battaramulla@jeewaeducation.lk", phones: [{ label: "011 288 9232", href: "tel:+94112889232" }, { label: "077 844 9993", href: "tel:+94778449993" }] },
    { name: "Jeewa Panadura", address: "474, Arthur V. Dias Mawatha, Panadura, Sri Lanka", email: "panadura@jeewaeducation.lk", phones: [{ label: "038 2243418", href: "tel:+94382243418" }, { label: "076 855 9993", href: "tel:+94768559993" }] },
    { name: "Jeewa Kandy", address: "483, First Floor, William Gopallawa Mawatha, Kandy, Sri Lanka", email: "kandy@jeewaeducation.lk", phones: [{ label: "081 222 1203", href: "tel:+94812221203" }, { label: "076 555 9993", href: "tel:+94765559993" }] },
    { name: "Jeewa Matara", address: "No. 320/15A, Anagarika Dharmapala Mw, Nupe, Matara, Sri Lanka", email: "matara@jeewaeducation.lk", phones: [{ label: "041 222 9772", href: "tel:+94412229772" }, { label: "076 588 4940", href: "tel:+94765884940" }] },
  ],
  australia: [
    { name: "Jeewa Brisbane", address: "28/445, Upper Edward St, Spring Hill, QLD 4000", email: "brisbane@jeewaeducation.com.au", phones: [{ label: "+61 450 527 737", href: "tel:+61450527737" }] },
    { name: "Jeewa Melbourne", address: "Suite 9.05, Level 9, 365 Little Collins St, Melbourne VIC 3000", email: "info@jeewaeducation.com.au", phones: [{ label: "+61 452 127 737", href: "tel:+61452127737" }, { label: "1300 755 667", href: "tel:1300755667" }] },
    { name: "Jeewa Perth", address: "Unit 10, Level 3, 231, Adelaide Terrace Perth 6000", email: "perth@jeewaeducation.com.au", phones: [{ label: "+61 430 616 737", href: "tel:+61430616737" }] },
  ],
};

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/JeewaEducation" },
  { label: "Instagram", href: "https://www.instagram.com/jeewa_education" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/jeewa-education" },
];

/** Intake months taken from the destination pages, plus "not sure". */
export const intakeOptions = ["January", "February", "July", "September", "November", "Not sure yet"];
export const studyLevels = ["Undergraduate", "Postgraduate", "Other"];
