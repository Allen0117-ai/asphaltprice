export const ga4MeasurementId = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID;
export const analyticsConsentEvent = "asphaltprice:analytics-consent-change";
export type AnalyticsChoice = "accepted" | "declined";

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

    gtag("consent", "default", { ...adsDenied, analytics_storage: "granted" });
    gtag("consent", "default", {
      ...adsDenied, analytics_storage: "denied", region: ${JSON.stringify(optInRegions)}, wait_for_update: 500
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
    gtag("config", measurementId, {
      cookie_domain: "none", allow_google_signals: false, allow_ad_personalization_signals: false
    });
  })();`;
}
