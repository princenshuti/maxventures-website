/** Privacy-conscious, consent-gated events. Never send form values or destination URLs. */
// A GA4 measurement ID is a public website tag, not an API key.
export const corporateMeasurementId = "G-6D4MKVQH2B";
export const isCorporateSite = () => typeof window !== "undefined" &&
  ["maxventures.rw", "www.maxventures.rw"].includes(window.location.hostname);
export type AnalyticsPreference = "unset" | "granted" | "denied";
export const preferenceKey = "mv-analytics-consent-v1";
export const preferenceEvent = "mv-analytics-preference";
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  [key: string]: unknown;
};
export function getAnalyticsPreference(): AnalyticsPreference {
  if (typeof window === "undefined") return "unset";
  try {
    const value = window.localStorage.getItem(preferenceKey);
    return value === "granted" || value === "denied" ? value : "unset";
  } catch { return "unset"; }
}
export function setAnalyticsPreference(value: Exclude<AnalyticsPreference, "unset">) {
  try { window.localStorage.setItem(preferenceKey, value); } catch { return; }
  window.dispatchEvent(new Event(preferenceEvent));
}
export function analyticsWindow() { return window as unknown as AnalyticsWindow; }
/** Match Google's gtag.js bootstrap: commands are queued as Arguments objects, not arrays. */
export function initializeGoogleTagQueue(win: AnalyticsWindow): NonNullable<AnalyticsWindow["gtag"]> {
  if (win.gtag) return win.gtag;
  win.dataLayer = win.dataLayer || [];
  // Google recognizes the native arguments object as its command format.
  win.gtag = function () {
    // eslint-disable-next-line prefer-rest-params -- gtag.js consumes the arguments object.
    win.dataLayer?.push(arguments);
  };
  return win.gtag;
}
export function safePageLocation(): string {
  const current = new URL(window.location.href);
  const safe = new URL(current.pathname, current.origin);
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content"]) {
    const value = current.searchParams.get(key);
    if (value && /^[a-z0-9_-]{1,80}$/i.test(value)) safe.searchParams.set(key, value);
  }
  return safe.toString();
}
export function safeReferrer(): string {
  try { return document.referrer ? new URL(document.referrer).origin : ""; } catch { return ""; }
}
export function trackLead(locale: "en" | "fr") {
  if (!isCorporateSite() || getAnalyticsPreference() !== "granted") return;
  analyticsWindow().gtag?.("event", "generate_lead", { send_to: corporateMeasurementId, form_type: "rfq", language: locale });
}
export function trackLinkIntent(href: string) {
  if (!isCorporateSite() || getAnalyticsPreference() !== "granted") return;
  const gtag = analyticsWindow().gtag;
  if (!gtag) return;
  if (href.startsWith("tel:")) { gtag("event", "contact_click", { send_to: corporateMeasurementId, contact_method: "phone" }); return; }
  if (href.startsWith("mailto:")) { gtag("event", "contact_click", { send_to: corporateMeasurementId, contact_method: "email" }); return; }
  try {
    const host = new URL(href, window.location.origin).hostname.toLowerCase().replace(/^www\./, "");
    if (["wa.me", "api.whatsapp.com", "web.whatsapp.com"].includes(host)) {
      gtag("event", "contact_click", { send_to: corporateMeasurementId, contact_method: "whatsapp" });
      return;
    }
    const platform = ["facebook.com", "instagram.com", "linkedin.com"].find(domain => host === domain || host.endsWith("." + domain));
    if (platform) gtag("event", "social_follow_click", { send_to: corporateMeasurementId, social_platform: platform.split(".")[0] });
  } catch { /* ignore invalid URLs */ }
}
