import { contact, offices, socials } from "@/content/site";

const BASE = "https://www.jeewaeducation.lk";

/** EducationalOrganization with every office as a LocalBusiness (schema.org JSON-LD). */
export function OrgJsonLd() {
  const branch = (o: (typeof offices.sriLanka)[number], country: "LK" | "AU") => ({
    "@type": "LocalBusiness",
    name: `${o.name.replace("Jeewa", "Jeewa Education")}`,
    parentOrganization: { "@id": `${BASE}/#organization` },
    address: { "@type": "PostalAddress", streetAddress: o.address, addressCountry: country },
    telephone: o.phones.map((p) => p.href.replace("tel:", "")),
    email: o.email,
    image: `${BASE}/images/logo-header-trim.png`,
    url: `${BASE}/contact`,
  });
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": `${BASE}/#organization`,
        name: "Jeewa Education",
        slogan: "The Leader in International Education",
        url: BASE,
        logo: `${BASE}/images/logo-header-trim.png`,
        foundingDate: "2003-12",
        email: contact.email.label,
        telephone: contact.headOfficePhone.href.replace("tel:", ""),
        address: { "@type": "PostalAddress", streetAddress: "201, Main Street", addressLocality: "Battaramulla", addressCountry: "LK" },
        sameAs: socials.map((s) => s.href),
      },
      ...offices.sriLanka.map((o) => branch(o, "LK")),
      ...offices.australia.map((o) => branch(o, "AU")),
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
