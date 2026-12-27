"use client";

import { useEffect } from "react";
import Script from "next/script";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export default function AnalyticsEvents() {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a, button") as HTMLElement | null;
      if (!anchor) return;

      const href = anchor instanceof HTMLAnchorElement ? anchor.getAttribute("href") || "" : "";
      const trackAttr = anchor.getAttribute("data-track") || "";

      const emit = (eventName: string, params: Record<string, string>) => {
        if (typeof window.gtag === "function") {
          window.gtag("event", eventName, params);
        }
      };

      if (href.includes("wa.me")) {
        emit("whatsapp_click", { link_url: href });
      } else if (href.startsWith("tel:")) {
        emit("phone_click", { link_url: href });
      } else if (href === "/iletisim" || trackAttr === "quote") {
        emit("quote_cta_click", { link_url: href || trackAttr });
      } else if (href === "/musteri-paneli") {
        emit("panel_login_click", { link_url: href });
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  if (!GA_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="lifego-ga4" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_ID}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
