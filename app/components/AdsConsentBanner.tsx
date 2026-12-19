"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  ADS_CONSENT_OPEN_EVENT,
  readAdsConsent,
  subscribeAdsConsent,
  writeAdsConsent,
  type AdsConsent,
} from "../lib/ads-consent";
import { KONA_PATH } from "../lib/openai-ads";

function getConsentSnapshot(): AdsConsent | "unset" {
  return readAdsConsent() ?? "unset";
}

function getServerConsentSnapshot(): AdsConsent | "unset" {
  return "unset";
}

const consentButtonClassName =
  "inline-flex min-w-28 items-center justify-center rounded-full border border-foreground px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground hover:text-white";

export function AdsConsentBanner() {
  const pathname = usePathname();
  const consent = useSyncExternalStore(
    subscribeAdsConsent,
    getConsentSnapshot,
    getServerConsentSnapshot,
  );
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const openSettings = () => setSettingsOpen(true);
    window.addEventListener(ADS_CONSENT_OPEN_EVENT, openSettings);
    return () => {
      window.removeEventListener(ADS_CONSENT_OPEN_EVENT, openSettings);
    };
  }, []);

  const visible = pathname === KONA_PATH && (consent === "unset" || settingsOpen);
  if (!visible) return null;

  const choose = (value: AdsConsent) => {
    writeAdsConsent(value);
    setSettingsOpen(false);
  };

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[90] border-t border-border bg-background px-6 py-4 md:px-12"
      role="dialog"
      aria-labelledby="ads-consent-title"
      aria-describedby="ads-consent-text"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <p
            id="ads-consent-title"
            className="text-sm font-medium text-foreground"
          >
            Advertising measurement
          </p>
          <p
            id="ads-consent-text"
            className="mt-1 text-sm leading-relaxed text-muted"
          >
            With your consent, we use OpenAI advertising measurement to record
            page visits and completed call bookings. See the{" "}
            <Link
              href="/privacy"
              className="text-foreground underline-offset-2 hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
        <div className="flex shrink-0 gap-3">
          <button
            type="button"
            className={consentButtonClassName}
            onClick={() => choose("denied")}
          >
            Decline
          </button>
          <button
            type="button"
            className={consentButtonClassName}
            onClick={() => choose("granted")}
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
