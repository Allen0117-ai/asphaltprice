"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { Button } from "@/components/ui/button";
import { analyticsConsentEvent, type AnalyticsChoice } from "@/lib/analytics";

declare global {
  interface Window {
    asphaltAnalytics?: {
      getChoice(): AnalyticsChoice | null;
      setChoice(choice: AnalyticsChoice): void;
    };
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(analyticsConsentEvent, onChange);
  return () => window.removeEventListener(analyticsConsentEvent, onChange);
}

export function AnalyticsConsent() {
  const choice = useSyncExternalStore(subscribe, () => window.asphaltAnalytics?.getChoice(), () => undefined);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const decline = useRef<HTMLDivElement>(null);
  const showChoices = choice === null || settingsOpen;

  useEffect(() => {
    if (settingsOpen) decline.current?.querySelector("button")?.focus({ preventScroll: true });
  }, [settingsOpen]);

  function chooseAnalytics(nextChoice: AnalyticsChoice) {
    window.asphaltAnalytics?.setChoice(nextChoice);
    setSettingsOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="w-fit rounded-sm text-left text-zinc-700 hover:text-zinc-950 focus-visible:outline-amber-500"
        aria-expanded={showChoices}
        aria-controls={showChoices ? "analytics-settings" : undefined}
        onClick={() => setSettingsOpen(true)}
      >
        Analytics settings
      </button>
      {showChoices && (
        <section
          id="analytics-settings"
          aria-labelledby="analytics-settings-title"
          className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-lg space-y-3 rounded-lg border border-zinc-300 bg-white p-4 text-sm text-zinc-700 shadow-lg sm:bottom-5"
        >
          <h2 id="analytics-settings-title" className="font-semibold text-zinc-950">Analytics cookies</h2>
          <p className="leading-6">
            We use Google Analytics to understand which pages visitors use. You can allow or decline analytics cookies and
            change your choice anytime in the footer. Limited measurement may continue without cookies.
          </p>
          <div ref={decline} className="flex flex-wrap gap-2">
            <Button size="sm" variant="outline" onClick={() => chooseAnalytics("declined")}>Decline analytics</Button>
            <Button size="sm" variant="outline" onClick={() => chooseAnalytics("accepted")}>Allow analytics</Button>
          </div>
        </section>
      )}
    </>
  );
}
