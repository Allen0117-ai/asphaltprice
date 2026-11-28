import Link from "next/link";
import type { Route } from "next";

import { ArrowRight, Calculator, CircleDollarSign, Ruler } from "lucide-react";

import { AsphaltCalculator } from "@/components/calculator/asphalt-calculator";
import { ContentCredentials } from "@/components/content/content-credentials";
import { DirectAnswer } from "@/components/content/direct-answer";
import { FaqAccordion } from "@/components/content/faq-accordion";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { StructuredData } from "@/components/seo/structured-data";
import { Card, CardContent } from "@/components/ui/card";
import { articleSchema, buildMetadata, breadcrumbSchema, faqSchema, webAppSchema, webPageSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const path = "/asphalt-cost-per-square-foot";

const pageDescription =
  "2026 asphalt cost per square foot planning chart: compare 2\", 2.5\", 3\", and 4\" compacted thickness for material vs. installed paving, plus live calculator.";

export const metadata = buildMetadata({
  title: "Asphalt Cost Per Square Foot (2026): 2\" to 4\" Price Chart",
  description: pageDescription,
  path
});

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Asphalt Cost Per Square Foot", href: "/asphalt-cost-per-square-foot" }
];

const faqs = [
  {
    question: "How do I estimate asphalt cost per square foot?",
    answer:
      "Divide the full installed estimate by the paved square footage. For material-only math, calculate tons first and multiply by the quoted price per ton."
  },
  {
    question: "Why do square-foot asphalt prices vary so much?",
    answer:
      "Thickness, base repair, drainage, labor, haul distance, access, and project size can all change the installed price per square foot."
  },
  {
    question: "Is cost per square foot better than cost per ton?",
    answer:
      "Cost per square foot is easier for comparing finished projects. Cost per ton is better for checking material quantity and supplier pricing."
  },
  {
    question: "Can I use this for parking lots?",
    answer:
      "Yes for early planning, but parking lots may also need striping, ADA markings, traffic control, and heavier base work."
  },
  {
    question: "Is this a final paving price?",
    answer:
      "No. Treat it as a planning guide. A contractor should inspect the site before giving a final installed price."
  }
];

const formulas = [
  {
    title: "Installed cost per square foot",
    text: "Full installed quote divided by paved square footage."
  },
  {
    title: "Material cost per square foot",
    text: "Tons needed multiplied by price per ton, then divided by square footage."
  },
  {
    title: "Why thickness matters",
    text: "A thicker asphalt section uses more tons over the same square footage."
  }
] as const;

const planningRanges = [
  {
    thickness: "2 inches (overlay / light)",
    tonsPer1000SqFt: "~12.9 tons / 1,000 sq ft",
    material: "$1.15–$1.80 / sq ft",
    installed: "$1.80–$2.85 / sq ft"
  },
  {
    thickness: "2.5 inches (residential)",
    tonsPer1000SqFt: "~16.2 tons / 1,000 sq ft",
    material: "$1.45–$2.25 / sq ft",
    installed: "$2.25–$3.55 / sq ft"
  },
  {
    thickness: "3 inches (standard driveway)",
    tonsPer1000SqFt: "~19.4 tons / 1,000 sq ft",
    material: "$1.75–$2.70 / sq ft",
    installed: "$2.70–$4.25 / sq ft"
  },
  {
    thickness: "4 inches (heavy-duty / lot)",
    tonsPer1000SqFt: "~25.9 tons / 1,000 sq ft",
    material: "$2.30–$3.60 / sq ft",
    installed: "$3.60–$5.70 / sq ft"
  }
] as const;

const relatedPages = [
  {
    href: "/asphalt-driveway-cost-calculator",
    title: "Asphalt driveway cost calculator",
    text: "Price 1-car, 2-car, and custom residential driveways in seconds."
  },
  {
    href: "/asphalt-prices-by-state",
    title: "Asphalt price per ton by state",
    text: "Compare 2026 U.S. regional per-ton planning bands and local quote tips."
  },
  {
    href: "/asphalt-driveway-thickness",
    title: "Driveway thickness guide",
    text: "Decide between 2\", 3\", and 4\" compacted depth for your vehicle load."
  },
  {
    href: "/parking-lot-paving-cost-calculator",
    title: "Parking lot paving cost",
    text: "Estimate square-foot paving plus striping for 5,000–25,000+ sq ft lots."
  }
] as const;

export default function AsphaltCostPerSquareFootPage() {
  return (
    <>
      <StructuredData
        data={[
          breadcrumbSchema(breadcrumbs),
          webAppSchema({
            name: "Asphalt Cost Per Square Foot Guide",
            description: pageDescription,
            url: `${siteConfig.url}/asphalt-cost-per-square-foot`
          }),
          articleSchema({ name: "Asphalt Cost Per Square Foot", description: pageDescription, path }),
          webPageSchema({ name: "Asphalt Cost Per Square Foot", description: pageDescription, path }),
          faqSchema(faqs)
        ]}
      />

      <section className="px-4 pb-12 pt-6 sm:pt-8 lg:pt-10">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="max-w-3xl space-y-4">
            <Breadcrumbs items={breadcrumbs} />
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/80 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-950">
              <CircleDollarSign className="h-3.5 w-3.5" />
              Square-foot pricing
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
              Asphalt Cost Per Square Foot (2026 Price Chart)
            </h1>
            <p className="text-lg leading-8 text-zinc-600">
              Compare 2026 asphalt paving prices per square foot across 2&quot;, 2.5&quot;, 3&quot;, and 4&quot;
              compacted thicknesses—separating material-only costs from installed surface ranges.
            </p>
          </div>

          <ContentCredentials path={path} />

          <DirectAnswer question="How much does asphalt cost per square foot in 2026?">
            <p>
              Using our 2026 U.S. national planning baseline ($90–$140/ton material, $140–$220/ton installed, 145
              lb/ft³, 7% waste), a standard 3-inch compacted asphalt surface averages roughly{" "}
              <strong className="font-semibold text-zinc-950">$1.75–$2.70 per sq ft for material</strong> and{" "}
              <strong className="font-semibold text-zinc-950">$2.70–$4.25 per sq ft installed</strong> before old
              pavement tear-out, base stone rebuilds, drainage fixes, or small-job minimums. Thinner 2-inch overlays
              estimate around $1.80–$2.85/sq ft installed, while 4-inch heavy-duty sections run $3.60–$5.70/sq ft. Always
              confirm compacted depth and base scope when comparing local per-sq-ft contractor bids.
            </p>
          </DirectAnswer>

          <AsphaltCalculator mode="asphalt" defaultValues={{ areaSqFt: 1000, thicknessInches: 3, wastePercent: 7, region: "national" }} />

          <section className="space-y-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 sm:p-6">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-zinc-500">2026 Quick Price Chart</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950">
                2026 U.S. planning cost per square foot by compacted thickness
              </h2>
              <p className="mt-3 text-sm leading-7 text-zinc-600">
                Editorial 2026 planning ranges derived from the calculator&apos;s national baseline ($90–$140/ton
                material, $140–$220/ton installed) at 145 lb/ft³ with 7% waste—not live contractor quotes. Removal, base
                reconstruction, drainage, and minimum crew charges can add $1–$4+/sq ft.
              </p>
            </div>
            <p className="text-xs text-zinc-500 sm:hidden">Swipe the table left or right to see every column.</p>
            <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-zinc-50 text-xs uppercase tracking-[0.14em] text-zinc-500">
                  <tr>
                    <th className="px-4 py-3 font-medium">Compacted thickness</th>
                    <th className="px-4 py-3 font-medium">Asphalt needed (incl. 7% waste)</th>
                    <th className="px-4 py-3 font-medium">Material only</th>
                    <th className="px-4 py-3 font-medium">Installed surface range</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {planningRanges.map((row) => (
                    <tr key={row.thickness}>
                      <td className="px-4 py-3 font-medium text-zinc-950">{row.thickness}</td>
                      <td className="px-4 py-3 text-zinc-600">{row.tonsPer1000SqFt}</td>
                      <td className="px-4 py-3 text-zinc-600">{row.material}</td>
                      <td className="px-4 py-3 font-medium text-zinc-900">{row.installed}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="grid gap-4 md:grid-cols-3">
            {formulas.map((item) => (
              <Card key={item.title} className="border-zinc-200 bg-zinc-50">
                <CardContent className="space-y-2">
                  <p className="text-base font-medium text-zinc-950">{item.title}</p>
                  <p className="text-sm leading-6 text-zinc-600">{item.text}</p>
                </CardContent>
              </Card>
            ))}
          </section>

          <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.85fr)]">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-amber-700">
                <Calculator className="h-4 w-4" />
                Unit conversion
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Use square-foot pricing carefully</h2>
              <div className="space-y-3 text-sm leading-7 text-zinc-600">
                <p>
                  Square-foot pricing is useful because it matches the way many homeowners and small property owners
                  think about the job. It can still hide big differences in thickness and base repair.
                </p>
                <p>
                  For a clean comparison, ask each contractor to quote the same paved area, compacted thickness, base
                  prep, drainage scope, cleanup, and warranty.
                </p>
              </div>
            </div>

            <Card className="border-zinc-200">
              <CardContent className="space-y-3">
                <Ruler className="h-5 w-5 text-amber-600" />
                <p className="text-base font-medium text-zinc-950">Best quick check</p>
                <p className="text-sm leading-6 text-zinc-600">
                  If one quote is much cheaper per square foot, check whether it uses a thinner asphalt layer or skips
                  repair work.
                </p>
              </CardContent>
            </Card>
          </section>

          <section className="space-y-5">
            <div className="max-w-3xl">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Related square-foot cost pages</h2>
              <p className="mt-3 text-sm leading-7 text-zinc-600">
                Compare square-foot cost with tonnage, material price, and the full quote scope.
              </p>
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
