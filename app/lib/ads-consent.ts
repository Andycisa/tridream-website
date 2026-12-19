export const ADS_CONSENT_KEY = "tridream-openai-ads-consent";
export const ADS_CONSENT_EVENT = "tridream-openai-ads-consent";
export const ADS_CONSENT_OPEN_EVENT = "tridream-openai-ads-consent-open";

export type AdsConsent = "granted" | "denied";

export function readAdsConsent(): AdsConsent | null {
  const value = window.localStorage.getItem(ADS_CONSENT_KEY);
  return value === "granted" || value === "denied" ? value : null;
}

export function writeAdsConsent(value: AdsConsent) {
  window.localStorage.setItem(ADS_CONSENT_KEY, value);
  window.dispatchEvent(new Event(ADS_CONSENT_EVENT));
}

export function openAdsConsentSettings() {
  window.dispatchEvent(new Event(ADS_CONSENT_OPEN_EVENT));
}

export function subscribeAdsConsent(onStoreChange: () => void) {
  window.addEventListener(ADS_CONSENT_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(ADS_CONSENT_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}
