import Link from "next/link";
import type { Route } from "next";

import { ArrowRight, CircleDollarSign, Scale, Truck } from "lucide-react";

import { AsphaltFormulaFigure } from "@/components/content/asphalt-formula-figure";
import { ContentCredentials } from "@/components/content/content-credentials";
import { DirectAnswer } from "@/components/content/direct-answer";
import { FaqAccordion } from "@/components/content/faq-accordion";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { StructuredData } from "@/components/seo/structured-data";
import { Card, CardContent } from "@/components/ui/card";
import { articleSchema, buildMetadata, breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/seo";

const path = "/hot-mix-asphalt-cost-per-ton";

const pageDescription =
  "Compare 2026 hot mix asphalt (HMA) cost per ton: plant pickup ($85–$155/ton planning range), delivered loads, and installed paving, plus mix-type differences.";

export const metadata = buildMetadata({
  title: "Hot Mix Asphalt Cost Per Ton (2026): Plant vs Installed",
  description: pageDescription,
  path
});

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Hot Mix Asphalt Cost Per Ton", href: "/hot-mix-asphalt-cost-per-ton" }
];

const faqs = [
  {
    question: "What does hot mix asphalt cost per ton mean?",
    answer:
      "It usually refers to the material unit price for hot mix asphalt. Delivery, installation, base work, and minimum charges may be separate."
  },
  {
    question: "Is hot mix asphalt cost per ton the same everywhere?",
    answer:
      "No. Plant distance, aggregate, binder prices, fuel, local demand, and season can all move the per-ton number."
  },
  {
    question: "Should I compare material-only or installed price?",
    answer:
      "Ask for both if possible. Material-only pricing helps you check asphalt cost, while installed pricing shows the full paving scope."
  },
  {
    question: "How do I turn per-ton price into project cost?",
    answer:
      "Calculate the tons needed, multiply by the quoted price per ton, then add delivery, labor, base repair, cleanup, and any minimum charges."
  },
  {
    question: "Is hot mix different from blacktop or tarmac?",
    answer:
      "These terms can overlap in everyday use. Contractors may say asphalt, hot mix, blacktop, or tarmac depending on region and project type."
  }
];

const quoteChecks = [
  "Is the price material-only, delivered, or installed?",
  "Which mix is being quoted?",
  "Is there a minimum load or small-job charge?",
  "Does the quote include trucking, fuel surcharge, and taxes?",
  "How long is the price valid?"
] as const;

const relatedPages = [
  {
    href: "/asphalt-prices-by-state",
    title: "Asphalt price per ton by state",
    text: "Check 2026 regional per-ton bands, plant price cards, and quote templates."
  },
  {
    href: "/asphalt-tonnage-calculator",
    title: "Asphalt tonnage calculator",
    text: "Calculate HMA tons from area, compacted depth, and density."
  },
  {
    href: "/asphalt-price-per-yard",
    title: "Asphalt price per yard",
    text: "Convert cubic yards to short tons (~2 tons/yd³) when comparing loads."
  },
  {
    href: "/blacktop-cost-per-ton",
    title: "Blacktop cost per ton",
    text: "Estimate residential blacktop dump-truck loads and driveway totals."
  }
] as const;

export default function HotMixAsphaltCostPerTonPage() {
  return (
    <>
      <StructuredData
        data={[
          breadcrumbSchema(breadcrumbs),
          articleSchema({ name: "Hot Mix Asphalt Cost Per Ton Guide", description: pageDescription, path }),
          webPageSchema({ name: "Hot Mix Asphalt Cost Per Ton Guide", description: pageDescription, path }),
          faqSchema(faqs)
        ]}
      />

      <section className="px-4 py-12">
        <div className="mx-auto max-w-5xl space-y-8">
          <div className="max-w-3xl space-y-4">
            <Breadcrumbs items={breadcrumbs} />
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-950">
              <CircleDollarSign className="h-3.5 w-3.5" />
              Per-ton pricing
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
              Hot Mix Asphalt (HMA) Cost Per Ton: Plant vs. Installed (2026)
            </h1>
            <p className="text-lg leading-8 text-zinc-600">
              See how 2026 hot mix asphalt (HMA) quotes break down between plant pickup, delivered dump-truck loads,
              and turnkey paving—and how mix grade (surface, binder/base, warm mix) changes the unit rate.
            </p>
          </div>

          <ContentCredentials path={path} />

          <DirectAnswer question="How much does hot mix asphalt (HMA) cost per ton in 2026?">
            <p>
              In 2026 U.S. planning estimates, hot mix asphalt material typically runs{" "}
              <strong className="font-semibold text-zinc-950">$85 to $155 per ton</strong> at the plant ($90–$140
              national baseline), while turnkey installed paving ranges from{" "}
              <strong className="font-semibold text-zinc-950">$130 to $240 per ton</strong> ($140–$220 national
              baseline) before heavy tear-out or base reconstruction. Two per-ton quotes are only comparable when they
              match both mix type (fine surface course vs. coarser binder/base course) and delivery scope (plant
              pickup, delivered load, or placed and compacted). Always confirm your nearest plant&apos;s mix spec,
              minimum load charge, haul rate, and tax before locking in a project budget.
            </p>
          </DirectAnswer>

          <section className="grid gap-4 md:grid-cols-3">
            {[
              ["Plant pickup (HMA material)", "2026 planning range: ~$85–$155/ton depending on U.S. region and mix grade."],
              ["Delivered hot mix", "Adds trucking, fuel surcharges, wait time, and small-load minimums."],
              ["Installed paving", "2026 planning range: ~$130–$240/ton for crew, paver, rolling, and overhead."]
            ].map(([title, text]) => (
              <Card key={title} className="border-zinc-200 bg-zinc-50">
                <CardContent className="space-y-2">
                  <p className="text-base font-medium text-zinc-950">{title}</p>
                  <p className="text-sm leading-6 text-zinc-600">{text}</p>
                </CardContent>
              </Card>
            ))}
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
              2026 HMA quote scopes: plant pickup vs. delivered vs. installed
            </h2>
            <p className="text-xs text-zinc-500 sm:hidden">Swipe the table left or right to see every column.</p>
            <div className="overflow-x-auto rounded-lg border border-zinc-200">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead className="bg-zinc-50 text-xs uppercase tracking-[0.14em] text-zinc-500">
                  <tr>
                    <th className="px-4 py-3 font-medium">Quote scope</th>
                    <th className="px-4 py-3 font-medium">2026 planning range</th>
                    <th className="px-4 py-3 font-medium">Usually includes</th>
                    <th className="px-4 py-3 font-medium">Ask about separately</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 text-zinc-600">
                  <tr>
                    <td className="px-4 py-3 font-medium text-zinc-950">Plant pickup (FOB)</td>
                    <td className="px-4 py-3">$85–$155 / ton</td>
                    <td className="px-4 py-3">Hot mix loaded at the plant</td>
                    <td className="px-4 py-3">Trucking, minimum load, tax, placement</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-zinc-950">Delivered load</td>
                    <td className="px-4 py-3">Plant rate + haul fee</td>
                    <td className="px-4 py-3">Material and stated truck delivery</td>
                    <td className="px-4 py-3">Wait time, fuel surcharge, labor, paver</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-zinc-950">Installed paving</td>
                    <td className="px-4 py-3">$130–$240 / ton</td>
                    <td className="px-4 py-3">Material, placement, rolling, stated scope</td>
                    <td className="px-4 py-3">Old tear-out, base repair, drainage, striping</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs leading-6 text-zinc-500">
              Note: Ranges above are editorial 2026 U.S. planning bands—not live plant offers. Compare regional bands
              and published 2026 plant price cards on{" "}
              <Link href="/asphalt-prices-by-state" className="font-medium text-amber-800 underline underline-offset-4">
                asphalt price per ton by state
              </Link>
              .
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
              How hot mix type affects your per-ton quote
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                ["Surface / wearing mix (3/8\"–1/2\")", "Finer aggregate used for the smooth top lift of residential driveways and parking lots. Often priced slightly above coarser base mix."],
                ["Binder / base mix (3/4\"–1\")", "Larger stone aggregate laid as the structural lower layer under heavy-duty drives, lanes, and commercial lots."],
                ["Warm mix (WMA) & cold patch", "Warm mix lowers placement temperature for cooler weather or long hauls; bagged/bulk cold patch is priced for small repairs, not full paving."]
              ].map(([title, text]) => (
                <Card key={title} className="border-zinc-200">
                  <CardContent className="space-y-2">
                    <p className="text-base font-medium text-zinc-950">{title}</p>
                    <p className="text-sm leading-6 text-zinc-600">{text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <AsphaltFormulaFigure />

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">How public market data fits</h2>
            <p className="text-sm leading-7 text-zinc-600">
              The U.S. Bureau of Labor Statistics tracks producer-price movement for paving mixtures and blocks, while
              the Energy Information Administration publishes regional diesel prices that help explain trucking
              pressure. Neither source is a retail hot-mix quote. We use them only as market context and explain the
              distinction on the <Link href="/methodology" className="font-medium text-amber-800 underline underline-offset-4">data and methodology page</Link>.
              A current local supplier rate remains the better input.
            </p>
          </section>

          <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.85fr)]">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-amber-700">
                <Scale className="h-4 w-4" />
                Price math
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Turn a per-ton quote into a project estimate</h2>
              <div className="space-y-3 text-sm leading-7 text-zinc-600">
                <p>First calculate tons. Then multiply tons by the quoted hot mix asphalt cost per ton.</p>
                <p>
                  After that, add the items that are often outside a material-only quote: trucking, minimum load,
                  base repair, labor, cleanup, and striping if the project is a parking lot.
                </p>
              </div>
            </div>

            <Card className="border-zinc-200">
              <CardContent className="space-y-3">
                <Truck className="h-5 w-5 text-amber-600" />
                <p className="text-base font-medium text-zinc-950">Ask before comparing</p>
                <ul className="space-y-2 text-sm leading-6 text-zinc-600">
                  {quoteChecks.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </section>

          <section className="space-y-5">
            <div className="max-w-3xl">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Related per-ton tools</h2>
              <p className="mt-3 text-sm leading-7 text-zinc-600">
                Continue from the material price to tonnage, installed cost, and contractor scope.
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
