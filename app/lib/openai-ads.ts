import { readAdsConsent } from "./ads-consent";

declare global {
  interface Window {
    oaiq?: (...args: unknown[]) => void;
  }
}

export const KONA_PATH = "/kona";

let lastTrackedPath: string | null = null;

export function resetTrackedPage() {
  lastTrackedPath = null;
}

export function trackPageView(pathname: string) {
  if (pathname !== KONA_PATH) {
    lastTrackedPath = null;
    return;
  }
  if (readAdsConsent() !== "granted") return;
  if (typeof window.oaiq !== "function") return;
  if (lastTrackedPath === pathname) return;

  lastTrackedPath = pathname;
  window.oaiq("measure", "contents_viewed", {
    type: "contents",
    contents: [
      {
        id: pathname,
        name: document.title,
        content_type: "page",
      },
    ],
  });
}

export function trackAppointmentScheduled() {
  if (readAdsConsent() !== "granted") return;
  if (typeof window.oaiq !== "function") return;

  window.oaiq(
    "measure",
    "custom",
    { type: "custom" },
    { custom_event_name: "coachingcall" },
  );
}
