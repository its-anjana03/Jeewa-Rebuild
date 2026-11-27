import type { Metadata } from "next";
import { Schibsted_Grotesk, Figtree } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const display = Schibsted_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
});

const body = Figtree({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

/** Set NEXT_PUBLIC_SITE_INDEXABLE=true on the real production deployment only; previews stay out of search results. */
const indexable = process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.jeewaeducation.lk"),
  title: { default: "Jeewa Education | Study in Your Dream Country", template: "%s | Jeewa Education" },
  description:
    "Award-winning international education consultancy in Sri Lanka and Australia. Study in Australia, New Zealand, the UK, Canada, Malaysia or Singapore with Jeewa Education.",
  applicationName: "Jeewa Education",
  openGraph: { type: "website", siteName: "Jeewa Education", locale: "en_LK", images: ["/images/og-default.jpg"] },
  twitter: { card: "summary_large_image" },
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} antialiased`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
