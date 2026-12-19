"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  readAdsConsent,
  subscribeAdsConsent,
  type AdsConsent,
} from "../lib/ads-consent";
import { KONA_PATH, resetTrackedPage, trackPageView } from "../lib/openai-ads";

const PIXEL_ID = "EFDX57tadFK3LS1CD8dd6n";
const PIXEL_DEBUG = process.env.NODE_ENV !== "production";

function getConsentSnapshot(): AdsConsent | "unset" {
  return readAdsConsent() ?? "unset";
}

function getServerConsentSnapshot(): AdsConsent | "unset" {
  return "unset";
}

export function OpenAIAdsPixel() {
  const pathname = usePathname();
  const consent = useSyncExternalStore(
    subscribeAdsConsent,
    getConsentSnapshot,
    getServerConsentSnapshot,
  );
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (consent === "granted") return;

    resetTrackedPage();
    if (typeof window.oaiq === "function") {
      window.oaiq("consent", false);
    }
  }, [consent]);

  useEffect(() => {
    if (!pathname) return;
    if (pathname !== KONA_PATH) {
      trackPageView(pathname);
      return;
    }
    if (consent !== "granted" || !ready) return;
    trackPageView(pathname);
  }, [consent, pathname, ready]);

  if (consent !== "granted" || pathname !== KONA_PATH) return null;

  return (
    <Script
      id="openai-ads-pixel"
      strategy="afterInteractive"
      onReady={() => {
        window.oaiq?.("consent", true);
        setReady(true);
      }}
    >
      {`
        !function(w,d,s,u){
          if(w.oaiq)return;
          var q=function(){q.q.push(arguments)};
          q.q=[];w.oaiq=q;
          var j=d.createElement(s);j.async=1;j.src=u;
          var f=d.getElementsByTagName(s)[0];
          f.parentNode.insertBefore(j,f);
        }(window,document,"script","https://bzrcdn.openai.com/sdk/oaiq.min.js");
        oaiq("consent", true);
        oaiq("init",{pixelId:"${PIXEL_ID}",debug:${PIXEL_DEBUG ? "true" : "false"}});
      `}
    </Script>
  );
}
