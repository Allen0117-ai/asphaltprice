import Link from "next/link";
import type { Route } from "next";

import { ArrowRight, Building2, ClipboardCheck, Truck } from "lucide-react";

import { AsphaltCalculator } from "@/components/calculator/asphalt-calculator";
import { ContentCredentials } from "@/components/content/content-credentials";
import { DirectAnswer } from "@/components/content/direct-answer";
import { FaqAccordion } from "@/components/content/faq-accordion";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { StructuredData } from "@/components/seo/structured-data";
import { Card, CardContent } from "@/components/ui/card";
import { computeAsphaltEstimate, formatCurrency, formatDecimal } from "@/lib/calculator/formulas";
import { buildMetadata, breadcrumbSchema, faqSchema, webAppSchema, webPageSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const pageDescription =
  "Estimate 2026 commercial parking lot paving cost: calculate asphalt tonnage, installed surface range, striping takeoff, and base work for 5,000–25,000+ sq ft.";

export const metadata = buildMetadata({
  title: "Parking Lot Paving Cost Calculator (2026): Per Sq Ft & Lot",
  description: pageDescription,
  path: "/parking-lot-paving-cost-calculator"
});

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Parking Lot Paving Cost Calculator", href: "/parking-lot-paving-cost-calculator" }
];

const faqs = [
  {
    question: "How do I estimate parking lot paving cost?",
    answer:
      "Measure the paved square footage, choose the asphalt thickness, estimate tons, then compare material, delivery, base work, striping, and installed labor."
  },
  {
    question: "Is a parking lot estimate different from a driveway estimate?",
    answer:
      "Yes. Parking lots often need heavier traffic planning, drainage, base repair, ADA layout, striping, and more staging than a simple driveway."
  },
  {
    question: "What thickness should I use for a parking lot?",
    answer:
      "Light-duty lots often start around 3 inches of compacted asphalt, while heavier traffic areas may need more. Ask a paving contractor to confirm the section."
  },
  {
    question: "Should striping be included in the paving quote?",
    answer:
      "Usually yes for a finished parking lot. Ask whether layout, striping, wheel stops, ADA markings, and cleanup are included."
  },
  {
    question: "How should I estimate parking lot striping cost?",
    answer:
      "Count standard and ADA spaces, arrows, crosswalks, fire lanes, and total line length. Keep striping as a separate quote line so paving and paint costs are easy to compare."
  },
  {
    question: "Is this a final contractor price?",
    answer:
      "No. It is a planning estimate. Final price depends on site access, base condition, drainage, local labor, asphalt plant distance, and project timing."
  }
];

const quoteItems = [
  "Square footage and compacted asphalt thickness",
  "Base repair, grading, drainage, and soft spot correction",
  "Material-only, delivered, and fully installed price",
  "Striping, ADA markings, cleanup, and traffic control",
  "Minimum mobilization charges and work schedule"
] as const;

const lotSizeBenchmarks = [
  { label: "Small retail / office lot (~15 stalls)", areaSqFt: 5000, thicknessInches: 3 },
  { label: "Mid-size commercial lot (~30 stalls)", areaSqFt: 10000, thicknessInches: 3 },
  { label: "Heavy-duty / delivery lot (~75 stalls)", areaSqFt: 25000, thicknessInches: 4 }
] as const;

const relatedPages = [
  {
    href: "/asphalt-paving-cost-calculator",
    title: "Asphalt paving cost calculator",
    text: "Plan smaller parking pads, shared lanes, and commercial aprons."
  },
  {
    href: "/asphalt-cost-per-square-foot",
    title: "Asphalt cost per square foot",
    text: "Compare 2\" to 4\" compacted square-foot paving cost ranges."
  },
  {
    href: "/asphalt-road-cost-calculator",
    title: "Private asphalt road cost",
    text: "Estimate heavier 4\" access roads and civil scope checklists."
  },
  {
    href: "/asphalt-contractor-guide",
    title: "Contractor quote checklist",
    text: "Verify compacted depth, drainage, striping, and base work in writing."
  }
] as const;

export default function ParkingLotPavingCostCalculatorPage() {
  return (
    <>
      <StructuredData
        data={[
          breadcrumbSchema(breadcrumbs),
          webAppSchema({
            name: "Parking Lot Paving Cost Calculator",
            description: pageDescription,
            url: `${siteConfig.url}/parking-lot-paving-cost-calculator`
          }),
          webPageSchema({ name: "Parking Lot Paving Cost Calculator", description: pageDescription, path: "/parking-lot-paving-cost-calculator" }),
          faqSchema(faqs)
        ]}
      />

      <section className="px-4 py-12">
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="max-w-3xl space-y-4">
            <Breadcrumbs items={breadcrumbs} />
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-950">
              <Building2 className="h-3.5 w-3.5" />
              Parking lot planning
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
              Parking Lot Paving Cost Calculator
            </h1>
            <p className="text-lg leading-8 text-zinc-600">
              Estimate asphalt tonnage and parking lot paving cost per square foot for a small lot, access area, or
              commercial pad before you ask contractors for bids.
            </p>
          </div>

          <ContentCredentials path="/parking-lot-paving-cost-calculator" />

          <DirectAnswer question="How much does it cost to pave an asphalt parking lot in 2026?">
            <p>
              For a typical <strong className="font-semibold text-zinc-950">10,000 sq ft commercial parking lot (~30 stalls)</strong>{" "}
              at 3 inches compacted with 8% waste (~195.8 tons), 2026 U.S. national planning bands estimate roughly{" "}
              <strong className="font-semibold text-zinc-950">$27,400–$43,100</strong> for installed asphalt paving
              (~$2.75–$4.30/sq ft) before full-depth base reconstruction, milling/tear-out, stormwater catch basins,
              concrete curbing, wheel stops, or ADA striping. Heavy truck zones built to 4 inches use 33% more asphalt.
            </p>
          </DirectAnswer>

          <AsphaltCalculator
            mode="asphalt"
            defaultValues={{ areaSqFt: 10000, thicknessInches: 3, wastePercent: 8, region: "national" }}
          />

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
              2026 parking lot paving planning table (U.S. national surface baseline)
            </h2>
            <p className="text-sm leading-7 text-zinc-600">
              Calculated at 145 lb/ft³ density with 8% waste ($90–$140/ton material, $140–$220/ton installed). Editorial
              planning budgets only—keep striping, curbing, milling, and drainage as separate bid items.
            </p>
            <p className="text-xs text-zinc-500 sm:hidden">Swipe the table left or right to compare every column.</p>
            <div className="overflow-x-auto rounded-lg border border-zinc-200 bg-white">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead className="bg-zinc-50 text-xs uppercase tracking-[0.14em] text-zinc-500">
                  <tr>
                    <th className="px-4 py-3 font-medium">Lot size</th>
                    <th className="px-4 py-3 font-medium">Area &amp; depth</th>
                    <th className="px-4 py-3 font-medium">Est. tons (8% waste)</th>
                    <th className="px-4 py-3 font-medium">Installed surface range</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 text-zinc-700">
                  {lotSizeBenchmarks.map((row) => {
                    const est = computeAsphaltEstimate({
                      areaSqFt: row.areaSqFt,
                      thicknessInches: row.thicknessInches,
                      wastePercent: 8,
                      region: "national"
                    });
                    return (
                      <tr key={row.label}>
                        <td className="px-4 py-3 font-medium text-zinc-950">{row.label}</td>
                        <td className="px-4 py-3">
                          {row.areaSqFt.toLocaleString("en-US")} sq ft @ {row.thicknessInches}&quot;
                        </td>
                        <td className="px-4 py-3">{formatDecimal(est.tons, 1)} tons</td>
                        <td className="px-4 py-3 font-medium text-zinc-900">
                          {formatCurrency(est.installedLow)}–{formatCurrency(est.installedHigh)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <section className="grid gap-4 md:grid-cols-3">
            {[
              ["Paving and striping", "Keep asphalt, line striping, ADA markings, and traffic control as separate costs."],
              ["Traffic and base work", "Traffic loads, drainage, access, and base condition can change the project scope."],
              ["Compare like-for-like quotes", "Match thickness, prep work, and cleanup before comparing totals."]
            ].map(([title, text]) => (
              <Card key={title} className="border-zinc-200 bg-zinc-50">
                <CardContent className="space-y-2">
                  <p className="text-base font-medium text-zinc-950">{title}</p>
                  <p className="text-sm leading-6 text-zinc-600">{text}</p>
                </CardContent>
              </Card>
            ))}
          </section>

          <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.85fr)]">
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Keep paving and parking lot striping costs separate</h2>
              <p className="text-sm leading-7 text-zinc-600">
                A useful parking lot estimate separates the asphalt surface from line striping, ADA markings,
                directional arrows, fire lanes, wheel stops, and traffic control. That makes a low paving bid easier
                to compare because missing paint or layout work stays visible.
              </p>
            </div>
            <Card className="border-zinc-200 bg-zinc-50">
              <CardContent className="space-y-3">
                <p className="text-base font-medium text-zinc-950">Striping takeoff</p>
                <p className="text-sm leading-6 text-zinc-600">
                  Ask for stall count, lineal feet, paint type, ADA symbols, arrows, crosswalks, mobilization, and
                  surface preparation as separate line items.
                </p>
              </CardContent>
            </Card>
          </section>

          <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.85fr)]">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-amber-700">
                <ClipboardCheck className="h-4 w-4" />
                Quote scope
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">What a parking lot paving quote should include</h2>
              <p className="text-sm leading-7 text-zinc-600">
                Parking lot work is not just asphalt by the ton. A useful bid should explain the base, drainage,
                thickness, striping, access, and cleanup so you can compare contractors fairly.
              </p>
              <ul className="space-y-2 text-sm leading-6 text-zinc-600">
                {quoteItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <Card className="border-zinc-200">
              <CardContent className="space-y-3">
                <Truck className="h-5 w-5 text-amber-600" />
                <p className="text-base font-medium text-zinc-950">Watch haul distance</p>
                <p className="text-sm leading-6 text-zinc-600">
                  A lot that sits far from the asphalt plant can cost more because trucks, crew time, and hot-mix
                  timing all matter.
                </p>
                <Link href="/asphalt-prices-by-state" className="inline-flex text-sm font-medium text-amber-700">
                  View regional price ranges
                </Link>
              </CardContent>
            </Card>
          </section>

          <section className="space-y-5">
            <div className="max-w-3xl">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Related parking lot cost pages</h2>
              <p className="mt-3 text-sm leading-7 text-zinc-600">
                Check unit price, tonnage, square-foot cost, and contractor scope before comparing bids.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {relatedPages.map((item) => (
                <Link key={item.href} href={item.href as Route}>
                  <Card className="h-full border-zinc-200 transition-colors hover:border-zinc-300 hover:bg-zinc-50">
                    <CardContent className="space-y-3">
                      <p className="text-base font-medium text-zinc-950">{item.title}</p>
                      <p className="text-sm leading-6 text-zinc-600">{item.text}</p>
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-amber-700">
                        Open page
                        <ArrowRight className="h-4 w-4" />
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
