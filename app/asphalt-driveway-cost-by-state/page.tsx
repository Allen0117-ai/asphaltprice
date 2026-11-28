import Link from "next/link";
import type { Route } from "next";

import { ArrowRight, MapPinned, WalletCards } from "lucide-react";

import { ContentCredentials } from "@/components/content/content-credentials";
import { DirectAnswer } from "@/components/content/direct-answer";
import { FaqAccordion } from "@/components/content/faq-accordion";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { StructuredData } from "@/components/seo/structured-data";
import { Card, CardContent } from "@/components/ui/card";
import { computeAsphaltEstimate, formatCurrency } from "@/lib/calculator/formulas";
import { regionPricing, stateBuckets, type RegionKey } from "@/lib/calculator/regional-prices";
import { articleSchema, buildMetadata, breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/seo";

const path = "/asphalt-driveway-cost-by-state";

const pageDescription =
  "Compare 2026 installed asphalt driveway budgets by U.S. region for 600, 800, and 1,200 sq ft driveways at 3\" depth—plus regional cost drivers and quote checks.";

export const metadata = buildMetadata({
  title: "Asphalt Driveway Cost by State (2026): Regional Budgets",
  description: pageDescription,
  path
});

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Asphalt Driveway Cost by State", href: path }
];

const stateDetailLinks: Partial<Record<string, Route>> = {
  Texas: "/asphalt-prices-by-state/texas" as Route
};

const regionalDrivewayBudgets: ReadonlyArray<{ region: RegionKey; label: string }> = [
  { region: "south", label: "South" },
  { region: "southCentral", label: "South Central" },
  { region: "midwest", label: "Midwest" },
  { region: "west", label: "West" },
  { region: "northeast", label: "Northeast" }
];

function range(low: number, high: number) {
  return `${formatCurrency(low)}–${formatCurrency(high)}`;
}

const relatedPages = [
  {
    href: "/asphalt-driveway-cost-calculator",
    title: "Asphalt driveway cost calculator",
    text: "Enter your exact driveway dimensions, depth, and project scope."
  },
  {
    href: "/asphalt-prices-by-state",
    title: "Asphalt price per ton by state",
    text: "Looking for per-ton material & plant pricing near you? Start here."
  },
  {
    href: "/asphalt-driveway-replacement-cost-calculator",
    title: "Driveway replacement cost",
    text: "Add tear-out, haul-away disposal, and base repair to your budget."
  },
  {
    href: "/asphalt-driveway-resurfacing-cost-calculator",
    title: "Driveway resurfacing cost",
    text: "Estimate a 1.5\"–2\" overlay when your existing base is still sound."
  }
] as const;

const faqs = [
  {
    question: "How much does an 800 sq ft asphalt driveway cost by U.S. region in 2026?",
    answer:
      "At 3 inches compacted with 7% waste (~15.5 tons), our 2026 regional planning bands place a standard 800 sq ft installed asphalt driveway around $2,020–$3,180 in the South, $2,170–$3,340 in the Midwest, $2,400–$3,650 in the West, and $2,480–$3,720 in the Northeast before tear-out, base stone rebuilds, or drainage work."
  },
  {
    question: "Why does asphalt driveway cost change so much by state?",
    answer:
      "Shorter paving seasons in northern states, higher metro labor rates, freeze-thaw base depth requirements, haul distance to the nearest hot-mix plant, and disposal fees all move residential driveway bids."
  },
  {
    question: "How is this page different from Asphalt Price Per Ton by State?",
    answer:
      "This page compares complete installed residential driveway budgets (600, 800, and 1,200 sq ft projects) across regions. If you need raw per-ton plant or delivered material rates, use our Asphalt Price Per Ton by State guide."
  },
  {
    question: "Are these guaranteed state contractor prices?",
    answer:
      "No. They are transparent 2026 editorial planning budgets modeled from regional per-ton installed bands at 3 inches compacted depth. Site prep, removal, drainage, and minimum crew charges can change your local quotes."
  }
];

export default function AsphaltDrivewayCostByStatePage() {
  return (
    <>
      <StructuredData
        data={[
          breadcrumbSchema(breadcrumbs),
          articleSchema({ name: "Asphalt Driveway Cost by State (2026): Regional Budgets", description: pageDescription, path }),
          webPageSchema({ name: "Asphalt Driveway Cost by State (2026): Regional Budgets", description: pageDescription, path }),
          faqSchema(faqs)
        ]}
      />

      <section className="px-4 pb-12 pt-6 sm:pt-8 lg:pt-10">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="max-w-3xl space-y-4">
            <Breadcrumbs items={breadcrumbs} />
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/80 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-950">
              <MapPinned className="h-3.5 w-3.5" />
              2026 Installed Driveway Project Budgets
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
              Asphalt Driveway Cost by State (2026 Regional Budgets)
            </h1>
            <p className="text-lg leading-8 text-zinc-600">
              Compare 2026 total installed driveway planning budgets for 600, 800, and 1,200 sq ft driveways across U.S.
              regions—so you can benchmark full contractor proposals before scheduling site visits.
            </p>
          </div>

          <ContentCredentials path={path} />

          <DirectAnswer question="How much does a full asphalt driveway cost across U.S. regions in 2026?">
            <p>
              For a standard <strong className="font-semibold text-zinc-950">800 sq ft two-car driveway</strong> at 3
              inches compacted (~15.5 tons with 7% waste), 2026 regional installed surface planning budgets run roughly{" "}
              <strong className="font-semibold text-zinc-950">$2,020–$3,180 in the South</strong>,{" "}
              <strong className="font-semibold text-zinc-950">$2,170–$3,340 in the Midwest</strong>,{" "}
              <strong className="font-semibold text-zinc-950">$2,400–$3,650 in the West</strong>, and{" "}
              <strong className="font-semibold text-zinc-950">$2,480–$3,720 in the Northeast</strong>. These editorial
              planning estimates cover the paved asphalt layer on a prepared base—not old driveway tear-out, deep gravel
              reconstruction, or drainage fixes. For raw per-ton plant rates, see{" "}
              <Link href="/asphalt-prices-by-state" className="font-medium text-amber-800 underline underline-offset-4">
                asphalt price per ton by state
              </Link>
              .
            </p>
          </DirectAnswer>

          <section className="space-y-4">
            <div className="max-w-3xl space-y-2">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
                2026 installed driveway budget table by U.S. region (3&quot; compacted)
              </h2>
              <p className="text-sm leading-7 text-zinc-600">
                Calculated using our 2026 regional installed bands (145 lb/ft³, 3 inches compacted, 7% waste). Add
                separate line items when your project requires old pavement tear-out, new gravel base, or drainage work.
              </p>
            </div>
            <p className="text-xs text-zinc-500 sm:hidden">Swipe the table left or right to see every column.</p>
            <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead className="bg-zinc-50 text-xs uppercase tracking-[0.14em] text-zinc-500">
                  <tr>
                    <th className="px-4 py-3 font-medium">U.S. Region</th>
                    <th className="px-4 py-3 font-medium">600 sq ft (~11.6 tons)</th>
                    <th className="px-4 py-3 font-medium">800 sq ft (~15.5 tons)</th>
                    <th className="px-4 py-3 font-medium">1,200 sq ft (~23.3 tons)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 text-zinc-700">
                  {regionalDrivewayBudgets.map((row) => {
                    const est600 = computeAsphaltEstimate({ areaSqFt: 600, thicknessInches: 3, wastePercent: 7, region: row.region });
                    const est800 = computeAsphaltEstimate({ areaSqFt: 800, thicknessInches: 3, wastePercent: 7, region: row.region });
                    const est1200 = computeAsphaltEstimate({ areaSqFt: 1200, thicknessInches: 3, wastePercent: 7, region: row.region });
                    return (
                      <tr key={row.region}>
                        <td className="px-4 py-3 font-medium text-zinc-950">{row.label}</td>
                        <td className="px-4 py-3">{range(est600.installedLow, est600.installedHigh)}</td>
                        <td className="px-4 py-3 font-medium text-zinc-950">{range(est800.installedLow, est800.installedHigh)}</td>
                        <td className="px-4 py-3">{range(est1200.installedLow, est1200.installedHigh)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="text-xs leading-6 text-zinc-500">
              Editorial 2026 planning budgets only—not live contractor quotes. Small 1-car driveways (under 500 sq ft)
              often hit contractor minimum mobilization charges ($1,500–$2,500+).{" "}
              <Link href="/methodology" className="font-medium text-amber-800 underline underline-offset-4">
                Read methodology &amp; limits
              </Link>
              .
            </p>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">States in each driveway cost region</h2>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {stateBuckets.map((bucket) => {
                const pricing = regionPricing[bucket.region];
                const sample800 = computeAsphaltEstimate({ areaSqFt: 800, thicknessInches: 3, wastePercent: 7, region: bucket.region });

                return (
                  <Card key={bucket.label} className="border-zinc-200">
                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-lg font-semibold text-zinc-950">{bucket.label}</p>
                        <p className="mt-1 text-sm leading-6 text-zinc-600">{pricing.note}</p>
                      </div>
                      <div className="space-y-1 text-sm text-zinc-700">
                        <p className="font-medium text-zinc-950">
                          800 sq ft @ 3&quot; installed: {range(sample800.installedLow, sample800.installedHigh)}
                        </p>
                        <p className="text-xs text-zinc-500">
                          (~${sample800.installedPerSqFtLow.toFixed(2)}–${sample800.installedPerSqFtHigh.toFixed(2)} / sq ft surface planning band)
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {bucket.states.map((state) => {
                          const detailHref = stateDetailLinks[state];
                          if (detailHref) {
                            return (
                              <Link
                                key={state}
                                href={detailHref}
                                className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-950 transition-colors hover:bg-amber-100"
                              >
                                {state} →
                              </Link>
                            );
                          }
                          return (
                            <span key={state} className="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-700">
                              {state}
                            </span>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Quote comparison checklist by scope</h2>
            <p className="text-xs text-zinc-500 sm:hidden">Swipe the table left or right to see every column.</p>
            <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="bg-zinc-50 text-xs uppercase tracking-[0.14em] text-zinc-500">
                  <tr>
                    <th className="px-4 py-3 font-medium">Line item</th>
                    <th className="px-4 py-3 font-medium">Quote A</th>
                    <th className="px-4 py-3 font-medium">Quote B</th>
                    <th className="px-4 py-3 font-medium">Why it matters</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 text-zinc-600">
                  <tr>
                    <td className="px-4 py-3 font-medium text-zinc-950">Compacted thickness</td>
                    <td className="px-4 py-3">Write value</td>
                    <td className="px-4 py-3">Write value</td>
                    <td className="px-4 py-3">Changes tonnage and durability</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-zinc-950">Base and drainage</td>
                    <td className="px-4 py-3">Included?</td>
                    <td className="px-4 py-3">Included?</td>
                    <td className="px-4 py-3">Often the largest hidden difference</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-zinc-950">Removal and cleanup</td>
                    <td className="px-4 py-3">Included?</td>
                    <td className="px-4 py-3">Included?</td>
                    <td className="px-4 py-3">Adds hauling and crew time</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <Card className="border-zinc-200 shadow-sm">
            <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-2">
                <WalletCards className="h-5 w-5 text-amber-600" />
                <p className="text-base font-medium text-zinc-950">Price your exact driveway dimensions</p>
                <p className="text-sm leading-6 text-zinc-600">
                  Enter custom square footage, thickness, waste, and region in our interactive driveway calculator.
                </p>
              </div>
              <Link
                href="/asphalt-driveway-cost-calculator"
                className="inline-flex h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-zinc-950 px-4 text-sm font-medium text-white transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2"
              >
                Open driveway calculator
                <ArrowRight className="h-4 w-4" />
              </Link>
            </CardContent>
          </Card>

          <section className="space-y-5">
            <div className="max-w-3xl">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
                Related calculators &amp; 2026 cost guides
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {relatedPages.map((item) => (
                <Link
                  key={item.href}
                  href={item.href as Route}
                  className="block h-full rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2"
                >
                  <Card className="group h-full border-zinc-200 transition-colors hover:border-zinc-300 hover:bg-zinc-50">
                    <CardContent className="flex h-full flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <p className="text-base font-medium text-zinc-950">{item.title}</p>
                        <p className="text-sm leading-6 text-zinc-600">{item.text}</p>
                      </div>
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-amber-700">
                        Open page
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>

          <section id="faq" className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">FAQ</h2>
            <FaqAccordion items={faqs} defaultOpenIndex={0} />
          </section>
        </div>
      </section>
    </>
  );
}
