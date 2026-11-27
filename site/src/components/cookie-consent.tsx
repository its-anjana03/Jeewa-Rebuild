"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/*
 * Marketing tags are placeholders, off by default. Set these environment variables to enable them:
 *   NEXT_PUBLIC_GA4_ID, NEXT_PUBLIC_GTM_ID, NEXT_PUBLIC_META_PIXEL_ID
 * They load only after the visitor chooses "Accept all". The default is essential cookies only.
 */
const GA4 = process.env.NEXT_PUBLIC_GA4_ID;
const GTM = process.env.NEXT_PUBLIC_GTM_ID;
const PIXEL = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const KEY = "jeewa-consent";
type Choice = "essential" | "all";

function readChoice(): Choice | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "all" || v === "essential" ? v : null;
  } catch {
    return null;
  }
}

export function CookieConsent() {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // read the stored choice after mount (storage is browser-only)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setChoice(readChoice());
    setReady(true);
  }, []);

  function decide(c: Choice) {
    setChoice(c);
    try {
      localStorage.setItem(KEY, c);
    } catch {
      /* storage unavailable: the choice holds for this visit only */
    }
  }

  const analytics = choice === "all";

  return (
    <>
      <AnimatePresence>
        {ready && choice === null && (
          <motion.div
            role="dialog"
            aria-label="Cookie preferences"
            className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-[560px] rounded-[22px] bg-white p-5 text-ink shadow-[0_30px_70px_-30px_rgba(0,13,61,0.7)] ring-1 ring-line sm:inset-x-auto sm:left-6"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-display text-[17px] font-bold text-jeewa-900">Cookies on this site</p>
            <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">
              We use essential cookies so the site works. With your permission we’d also use analytics to understand which pages help students most.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" onClick={() => decide("essential")} className="font-display h-11 rounded-full px-5 text-[15px] font-bold text-jeewa-900 ring-1 ring-line hover:bg-jeewa-50">
                Essential only
              </button>
              <button type="button" onClick={() => decide("all")} className="font-display h-11 rounded-full bg-jeewa-600 px-5 text-[15px] font-bold text-white hover:bg-jeewa-700">
                Accept all
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {analytics && GA4 && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA4}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA4}');`}</Script>
        </>
      )}
      {analytics && GTM && (
        <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM}');`}</Script>
      )}
      {analytics && PIXEL && (
        <Script id="meta-pixel" strategy="afterInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL}');fbq('track','PageView');`}</Script>
      )}
    </>
  );
}
