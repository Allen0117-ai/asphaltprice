import Link from "next/link";
import type { Route } from "next";

import { ArrowRight, Cuboid, Scale } from "lucide-react";

import { AsphaltUnitConverter } from "@/components/calculator/asphalt-unit-converter";
import { AsphaltFormulaFigure } from "@/components/content/asphalt-formula-figure";
import { ContentCredentials } from "@/components/content/content-credentials";
import { DirectAnswer } from "@/components/content/direct-answer";
import { FaqAccordion } from "@/components/content/faq-accordion";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { StructuredData } from "@/components/seo/structured-data";
import { Card, CardContent } from "@/components/ui/card";
import { articleSchema, buildMetadata, breadcrumbSchema, faqSchema, webAppSchema, webPageSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const path = "/asphalt-price-per-yard";

const pageDescription =
  "Convert asphalt price per cubic yard to tons: 1 yd³ weighs ~1.96 short tons (~$176–$274 material planning range). Includes interactive yard-to-ton converter.";

export const metadata = buildMetadata({
  title: "Asphalt Price Per Yard (2026): Cubic Yard to Ton Guide",
  description: pageDescription,
  path
});

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Asphalt Price Per Yard", href: path }
];

const yardCostRows = [
  {
    yards: "1 cubic yard",
    tons: "~1.96 short tons (≈ 2 tons)",
    materialRange: "~$176–$274 (material planning)",
    coverageAt3In: "~108 sq ft at 3 in compacted"
  },
  {
    yards: "5 cubic yards",
    tons: "~9.8 short tons",
    materialRange: "~$880–$1,370 (material planning)",
    coverageAt3In: "~540 sq ft at 3 in compacted"
  },
  {
    yards: "10 cubic yards",
    tons: "~19.6 short tons",
    materialRange: "~$1,760–$2,740 (material planning)",
    coverageAt3In: "~1,080 sq ft at 3 in compacted"
  },
  {
    yards: "20 cubic yards",
    tons: "~39.2 short tons",
    materialRange: "~$3,520–$5,480 (material planning)",
    coverageAt3In: "~2,160 sq ft at 3 in compacted"
  }
] as const;

const relatedPages = [
  {
    href: "/asphalt-tonnage-calculator",
    title: "Asphalt tonnage calculator",
    text: "Calculate tons from area, thickness, and waste allowance."
  },
  {
    href: "/asphalt-prices-by-state",
    title: "Asphalt price per ton by state",
    text: "Compare 2026 regional per-ton planning bands and plant price cards."
  },
  {
    href: "/asphalt-millings-calculator",
    title: "Asphalt millings calculator",
    text: "Estimate recycled asphalt (RAP) tons and compacted cubic yards."
  },
  {
    href: "/asphalt-cost-per-square-foot",
    title: "Asphalt cost per sq ft",
    text: "Translate material and installed paving costs into per-sq-ft ranges."
  }
] as const;

const faqs = [
  {
    question: "How much does a cubic yard of asphalt cost in 2026?",
    answer:
      "At 145 lb/ft³ planning density, one compacted cubic yard of hot-mix asphalt weighs about 1.96 short tons (roughly 2 tons). Using the 2026 national material planning baseline ($90–$140/ton), that equals roughly $176–$274 per cubic yard for material only before delivery or paving labor."
  },
  {
    question: "How many tons are in a cubic yard of asphalt?",
    answer:
      "At 145 lb/ft³ compacted density, one cubic yard equals 3,915 lb, or 1.96 U.S. short tons (commonly rounded to 2 tons for quick planning). Actual weight changes by aggregate, air voids, and compaction."
  },
  {
    question: "Is asphalt usually sold by the cubic yard or by the ton?",
    answer:
      "Hot mix asphalt plants almost always weigh and sell asphalt by the ton (or metric tonne), while excavation, base gravel, and some millings suppliers quote by the cubic yard. Convert yards to tons before comparing quotes."
  },
  {
    question: "Can I convert price per yard to price per ton?",
    answer:
      "Yes for early planning: divide the quoted price per cubic yard by 1.96 (or roughly 2) to estimate the price per short ton, then verify whether the quote means loose truck yards or compacted cubic yards."
  },
  {
    question: "How many square feet does 1 cubic yard of asphalt cover?",
    answer:
      "One compacted cubic yard (27 cubic feet) covers 162 sq ft at 2 inches deep, 108 sq ft at 3 inches deep, or 81 sq ft at 4 inches deep before waste."
  }
];

export default function AsphaltPricePerYardPage() {
  return (
    <>
      <StructuredData
        data={[
          breadcrumbSchema(breadcrumbs),
          webAppSchema({
            name: "Asphalt Cubic Yard to Ton & Cost Converter",
            description: pageDescription,
            url: `${siteConfig.url}${path}`
          }),
          articleSchema({ name: "Asphalt Price Per Yard (2026): Cubic Yard to Ton Guide", description: pageDescription, path }),
          webPageSchema({ name: "Asphalt Price Per Yard (2026): Cubic Yard to Ton Guide", description: pageDescription, path }),
          faqSchema(faqs)
        ]}
      />

      <section className="px-4 py-12">
        <div className="mx-auto max-w-5xl space-y-8">
          <div className="max-w-3xl space-y-4">
            <Breadcrumbs items={breadcrumbs} />
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-950">
              <Cuboid className="h-3.5 w-3.5" />
              2026 Cubic Yard to Ton Pricing &amp; Converter
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
              Asphalt Price Per Cubic Yard &amp; Yard-to-Ton Converter
            </h1>
            <p className="text-lg leading-8 text-zinc-600">
              Convert cubic yards or square yards of asphalt into short tons and check 2026 material planning costs
              before comparing plant pickup or contractor bids.
            </p>
          </div>

          <ContentCredentials path={path} />

          <DirectAnswer question="How much does a cubic yard of asphalt cost and weigh in 2026?">
            <p>
              At this site&apos;s 145 lb/ft³ compacted planning density,{" "}
              <strong className="font-semibold text-zinc-950">1 cubic yard of hot-mix asphalt weighs 3,915 lb (about 1.96 short tons, or ~2 tons)</strong>{" "}
              and covers 108 sq ft at 3 inches compacted (162 sq ft at 2 inches). Using the 2026 U.S. national material
              planning band ($90–$140/ton), 1 cubic yard works out to roughly{" "}
              <strong className="font-semibold text-zinc-950">$176–$274 for material only</strong> before trucking,
              minimum loads, or installation. To convert a yard quote to tons, divide price per cubic yard by ~1.96 (or
              2), and confirm with the supplier whether &quot;yard&quot; means compacted volume or loose truck volume.
            </p>
          </DirectAnswer>

          <AsphaltUnitConverter />

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
              2026 asphalt cost &amp; coverage by cubic yard (planning table)
            </h2>
            <p className="text-sm leading-7 text-zinc-600">
              Calculated at 145 lb/ft³ compacted density and the 2026 U.S. national material planning range ($90–$140/ton)
              before waste, trucking, or installation labor. Replace with a local plant quote when ordering.
            </p>
            <p className="text-xs text-zinc-500 sm:hidden">Swipe the table left or right to see every column.</p>
            <div className="overflow-x-auto rounded-lg border border-zinc-200">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead className="bg-zinc-50 text-xs uppercase tracking-[0.14em] text-zinc-500">
                  <tr>
                    <th className="px-4 py-3 font-medium">Compacted volume</th>
                    <th className="px-4 py-3 font-medium">Estimated weight</th>
                    <th className="px-4 py-3 font-medium">2026 material planning range</th>
                    <th className="px-4 py-3 font-medium">Coverage @ 3&quot; depth</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 text-zinc-600">
                  {yardCostRows.map((row) => (
                    <tr key={row.yards}>
                      <td className="px-4 py-3 font-medium text-zinc-950">{row.yards}</td>
                      <td className="px-4 py-3">{row.tons}</td>
                      <td className="px-4 py-3">{row.materialRange}</td>
                      <td className="px-4 py-3">{row.coverageAt3In}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs leading-6 text-zinc-500">
              Note: Editorial planning figures only, not live plant offers. Read how density affects cubic-yard math on
              our{" "}
              <Link href="/methodology" className="font-medium text-amber-800 underline underline-offset-4">
                data and methodology page
              </Link>
              .
            </p>
          </section>

          <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.8fr)]">
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
                Why cubic-yard quotes need a density check
              </h2>
              <div className="space-y-3 text-sm leading-7 text-zinc-600">
                <p>
                  Excavation, stone base, and recycled millings are frequently discussed in cubic yards, whereas hot mix
                  asphalt plants bill by verified scale-ticket tons.
                </p>
                <p>
                  Ask whether a cubic-yard quote refers to compacted finished pavement volume or loose material in a dump
                  truck bed. Confirm mix type, minimum load, delivery fee, and tax before comparing against per-ton bids.
                </p>
              </div>
            </div>
            <Card className="border-zinc-200">
              <CardContent className="space-y-3">
                <Scale className="h-5 w-5 text-amber-600" />
                <p className="text-base font-medium text-zinc-950">Ordering from square feet instead?</p>
                <p className="text-sm leading-6 text-zinc-600">
                  Measure length, width, and compacted thickness directly in our tonnage calculator so waste is built in.
                </p>
                <Link
                  href="/asphalt-tonnage-calculator"
                  className="inline-flex items-center gap-2 text-sm font-medium text-amber-700"
                >
                  Open tonnage calculator
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          </section>

          <AsphaltFormulaFigure />

          <section className="space-y-5">
            <div className="max-w-3xl">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Related calculators &amp; 2026 cost guides</h2>
              <p className="mt-3 text-sm leading-7 text-zinc-600">
                Compare cubic-yard conversions with regional per-ton pricing, millings volume, and square-foot rates.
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
