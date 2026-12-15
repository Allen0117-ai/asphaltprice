export const ga4MeasurementId = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID;
export const analyticsConsentEvent = "asphaltprice:analytics-consent-change";
export type AnalyticsChoice = "accepted" | "declined";

declare global {
  interface Window {
    asphaltAnalytics?: {
      getChoice(): AnalyticsChoice | null;
      setChoice(choice: AnalyticsChoice): void;
      trackPageView(pathname: string): void;
      startMeasurement(): void;
      trackEstimate(): boolean;
    };
  }
}

const analyticsConsentKey = "asphaltprice:analytics-consent";
const optInRegions = [
  "AT", "BE", "BG", "CH", "CY", "CZ", "DE", "DK", "EE", "ES", "FI", "FR", "GB", "GR", "HR",
  "HU", "IE", "IS", "IT", "LI", "LT", "LU", "LV", "MT", "NL", "NO", "PL", "PT", "RO", "SE", "SI", "SK"
];

export function createAnalyticsBootstrap(measurementId: string) {
  return `(() => {
    if (window.asphaltAnalytics) return;
    const measurementId = ${JSON.stringify(measurementId)};
    const consentKey = ${JSON.stringify(analyticsConsentKey)};
    const consentEvent = ${JSON.stringify(analyticsConsentEvent)};
    const adsDenied = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };
    const isChoice = (value) => value === "accepted" || value === "declined";
    window.dataLayer = window.dataLayer || [];
    const gtag = window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };

    const origin = window.location.origin;
    const canonicalLocation = (pathname) => origin + pathname.split(/[?#]/, 1)[0];
    function sanitizeReferrer(value) {
      try {
        const referrer = new URL(value);
        if (referrer.protocol !== "https:" && referrer.protocol !== "http:") return "";
        return referrer.origin === origin ? canonicalLocation(referrer.pathname) : referrer.origin + "/";
      } catch {
        return "";
      }
    }

    const entryPath = window.location.pathname;
    const entryReferrer = sanitizeReferrer(document.referrer);
    let previousLocation;
    let pendingPages = [];
    function sendPageView(page) {
      gtag("set", page);
      gtag("event", "page_view", { ...page, send_to: measurementId });
    }

    function trackPageView(pathname) {
      const pageLocation = canonicalLocation(pathname);
      if (pageLocation === previousLocation) return;
      const page = {
        page_location: pageLocation,
        page_referrer: previousLocation || entryReferrer,
        page_title: document.title
      };
      previousLocation = pageLocation;
      if (pendingPages) pendingPages.push(page);
      else sendPageView(page);
    }

    // Configure and flush only once the tag is ready, so a late load honors the latest consent.
    function startMeasurement() {
      if (!pendingPages) return;
      gtag("config", measurementId, {
        send_page_view: false, cookie_domain: "none", allow_google_signals: false, allow_ad_personalization_signals: false
      });
      for (const page of pendingPages) sendPageView(page);
      pendingPages = null;
    }

    gtag("consent", "default", { ...adsDenied, analytics_storage: "granted" });
    gtag("consent", "default", {
      ...adsDenied, analytics_storage: "denied", region: ${JSON.stringify(optInRegions)}, wait_for_update: 500
    });
    gtag("set", { page_location: canonicalLocation(entryPath), page_referrer: entryReferrer });
    gtag("set", {
      ads_data_redaction: true, url_passthrough: false, send_page_view: false, cookie_domain: "none"
    });

    let storage;
    let choice = null;
    function applyChoice(nextChoice) {
      if (!isChoice(nextChoice) || nextChoice === choice) return;
      choice = nextChoice;
      gtag("consent", "update", { ...adsDenied, analytics_storage: choice === "accepted" ? "granted" : "denied" });
      if (choice === "declined") {
        document.cookie = "_ga=; Max-Age=0; Path=/";
        document.cookie = "_ga_" + measurementId.slice(2) + "=; Max-Age=0; Path=/";
      }
      window.dispatchEvent(new Event(consentEvent));
    }

    try {
      storage = window.localStorage;
      applyChoice(storage.getItem(consentKey));
    } catch {
      // A browser that blocks storage can still change consent for this page.
    }

    window.asphaltAnalytics = {
      getChoice: () => choice,
      trackPageView,
      startMeasurement,
      trackEstimate() {
        // Never queue estimates or infer permission from regional defaults.
        if (choice !== "accepted" || pendingPages || previousLocation !== canonicalLocation(window.location.pathname)) return false;
        gtag("event", "estimate_completed", { send_to: measurementId });
        return true;
      },
      setChoice(nextChoice) {
        applyChoice(nextChoice);
        if (!isChoice(nextChoice)) return;
        try {
          storage?.setItem(consentKey, nextChoice);
        } catch {
          // The choice still applies in this page.
        }
      }
    };
    window.addEventListener("storage", (event) => {
      if (event.storageArea === storage && event.key === consentKey) applyChoice(event.newValue);
    });
    gtag("js", new Date());
    trackPageView(entryPath);
  })();`;
}
