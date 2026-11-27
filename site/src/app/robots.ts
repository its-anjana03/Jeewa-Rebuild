import type { MetadataRoute } from "next";

const indexable = process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true";

/** Production (NEXT_PUBLIC_SITE_INDEXABLE=true) allows crawling; every preview deployment blocks it. */
export default function robots(): MetadataRoute.Robots {
  return indexable
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: "https://www.jeewaeducation.lk/sitemap.xml", host: "https://www.jeewaeducation.lk" }
    : { rules: { userAgent: "*", disallow: "/" } };
}
