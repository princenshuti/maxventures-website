"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { analyticsWindow, corporateMeasurementId, isCorporateSite, getAnalyticsPreference, preferenceEvent, safePageLocation, safeReferrer, setAnalyticsPreference, trackLinkIntent } from "@/lib/analytics";
import type { Locale } from "@/lib/i18n";

const subscribe = (callback: () => void) => {
  window.addEventListener(preferenceEvent, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(preferenceEvent, callback);
    window.removeEventListener("storage", callback);
  };
};
const serverPreference = () => "unset" as const;
const subscribeHost = () => () => {};
const serverHost = () => false;

export function AnalyticsConsent({ measurementId, locale }: { measurementId: string; locale: Locale }) {
  const preference = useSyncExternalStore(subscribe, getAnalyticsPreference, serverPreference);
  const pathname = usePathname();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const lastPage = useRef("");
  const live = useSyncExternalStore(subscribeHost, isCorporateSite, serverHost);
  const validId = live && measurementId === corporateMeasurementId;

  useEffect(() => {
    if (!validId) return;
    const win = analyticsWindow();
    if (preference !== "granted") {
      win["ga-disable-" + measurementId] = true;
      lastPage.current = "";
      if (win.gtag) win.gtag("consent", "update", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      return;
    }
    win["ga-disable-" + measurementId] = false;
    if (!win.gtag) {
      win.dataLayer = win.dataLayer || [];
      win.gtag = function (...args: unknown[]) { win.dataLayer?.push(args); };
      win.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      win.gtag("js", new Date());
      const script = document.createElement("script");
      script.async = true;
      script.id = "mv-ga4";
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(measurementId);
      document.head.appendChild(script);
    } else {
      win.gtag("consent", "update", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    }
    const configuredKey = "mv-ga4-configured-" + measurementId;
    if (!win[configuredKey]) {
      win.gtag("config", measurementId, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false, page_location: safePageLocation(), page_referrer: safeReferrer() });
      win[configuredKey] = true;
    }
    const location = safePageLocation();
    if (lastPage.current !== location) {
      win.gtag("set", { page_location: location, page_referrer: safeReferrer() });
      win.gtag("event", "page_view", { send_to: measurementId, page_location: location, page_title: document.title, page_referrer: safeReferrer() });
      lastPage.current = location;
    }
    const capture = (event: MouseEvent) => {
      const anchor = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (anchor instanceof HTMLAnchorElement) trackLinkIntent(anchor.href);
    };
    document.addEventListener("click", capture, true);
    return () => document.removeEventListener("click", capture, true);
  }, [preference, pathname, measurementId, validId]);

  if (!validId) return null;
  const en = locale === "en";
  const choose = (value: "granted" | "denied") => {
    setAnalyticsPreference(value);
    setSettingsOpen(false);
  };
  const open = preference === "unset" || settingsOpen;
  return (
    <div className="mx-auto max-w-6xl px-6 pb-5 text-sm text-dim">
      {open ? (
        <section aria-label={en ? "Analytics preferences" : "Préférences statistiques"} className="rounded-xl border border-edge bg-panel p-4">
          <p className="font-semibold text-bright">{en ? "Website analytics" : "Statistiques du site"}</p>
          <p className="mt-1 text-sm">{en ? "Allow optional analytics to help us improve services. Your enquiry details are not sent as analytics events. You can change this choice at any time." : "Autorisez les statistiques facultatives pour améliorer nos services. Le contenu de vos demandes n'est pas transmis dans les événements statistiques. Vous pouvez modifier ce choix à tout moment."}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => choose("granted")} className="rounded-lg border border-edge px-4 py-2 font-medium text-bright hover:border-brand-300">{en ? "Allow analytics" : "Autoriser"}</button>
            <button type="button" onClick={() => choose("denied")} className="rounded-lg border border-edge px-4 py-2 font-medium text-bright hover:border-brand-300">{en ? "Decline analytics" : "Refuser"}</button>
          </div>
        </section>
      ) : (
        <button type="button" onClick={() => setSettingsOpen(true)} className="underline underline-offset-4 hover:text-bright">{en ? "Analytics preferences" : "Préférences statistiques"}</button>
      )}
    </div>
  );
}
