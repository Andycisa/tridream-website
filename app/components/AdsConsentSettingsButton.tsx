"use client";

import { usePathname } from "next/navigation";
import { openAdsConsentSettings } from "../lib/ads-consent";
import { KONA_PATH } from "../lib/openai-ads";

export function AdsConsentSettingsButton() {
  const pathname = usePathname();
  if (pathname !== KONA_PATH) return null;

  return (
    <>
      <span aria-hidden="true">|</span>
      <button
        type="button"
        onClick={openAdsConsentSettings}
        className="transition-colors hover:text-foreground"
      >
        Advertising settings
      </button>
    </>
  );
}
