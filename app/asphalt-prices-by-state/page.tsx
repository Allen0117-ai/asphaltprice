import Link from "next/link";
import type { Route } from "next";

import { ArrowRight, BookOpen, Calculator, MapPinned } from "lucide-react";

import { AsphaltCalculator } from "@/components/calculator/asphalt-calculator";
import { ContentCredentials } from "@/components/content/content-credentials";
import { DirectAnswer } from "@/components/content/direct-answer";
import { FaqAccordion } from "@/components/content/faq-accordion";
import { StickySectionNav } from "@/components/content/sticky-section-nav";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { StructuredData } from "@/components/seo/structured-data";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/calculator/formulas";
import { regionPricing, stateBuckets, type RegionKey } from "@/lib/calculator/regional-prices";
import { articleSchema, buildMetadata, breadcrumbSchema, faqSchema, webAppSchema, webPageSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const path = "/asphalt-prices-by-state";

const pageDescription =
  "2026 asphalt cost per ton planning guide: $85–$155/ton material and $130–$240/ton installed across U.S. regions, plus 2026 plant price cards and quote tips.";

export const metadata = buildMetadata({
  title: "Asphalt Price Per Ton (2026): $85–$155 Near Me & By State",
  description: pageDescription,
  path
});

const quickNav = [
  { label: "2026 price table", href: "#regional-table" },
  { label: "Local estimator", href: "#local-estimator" },
  { label: "Published cards", href: "#price-examples" },
  { label: "State groups", href: "#state-bands" },
  { label: "Why prices vary", href: "#why-vary" },
  { label: "Near-me quote template", href: "#contractor-quotes" },
  { label: "Related tools", href: "#related-tools" },
  { label: "FAQ", href: "#faq" }
] as const;

const quickNavSections = quickNav.map((item) => ({ id: item.href, label: item.label }));

const regionalPriceRows: ReadonlyArray<{ region: RegionKey; label: string; sampleStates: string }> = [
  { region: "national", label: "U.S. national baseline", sampleStates: "All 50 states (planning midpoint)" },
  { region: "south", label: "South", sampleStates: "FL, GA, NC, SC, TN, VA, AL, LA" },
  { region: "southCentral", label: "South Central", sampleStates: "TX, OK" },
  { region: "midwest", label: "Midwest", sampleStates: "OH, IL, MI, IN, WI, MN, MO, IA" },
  { region: "west", label: "West", sampleStates: "CA, WA, OR, CO, AZ, NV, UT" },
  { region: "northeast", label: "Northeast", sampleStates: "NY, NJ, PA, MA, CT, MD, VT, ME" }
];

const faqs = [
  {
    question: "How much does asphalt cost per ton in 2026?",
    answer:
      "Across our 2026 U.S. regional planning bands, asphalt material generally falls between $85 and $155 per ton ($90–$140 national baseline), while installed paving ranges from $130 to $240 per ton ($140–$220 national baseline). Actual local quotes depend on your nearest plant, mix type, haul distance, minimum load, and base prep."
  },
  {
    question: "How do I find asphalt price per ton near me?",
    answer:
      "First calculate the tons you need using the estimator below, then search for hot-mix asphalt plants or paving contractors in your city or county. Ask two or three for current quotes using the same mix, tonnage, and scope—separating plant pickup, delivery, and full installation."
  },
  {
    question: "Is asphalt price per ton near me the same as the installed driveway price?",
    answer:
      "No. Material price per ton usually covers asphalt mix loaded at the plant. Installed pricing adds trucking, crew labor, paving equipment, compaction, base repair, removal, grading, cleanup, and contractor overhead."
  },
  {
    question: "Are these exact live state prices?",
    answer:
      "No. The regional table provides editorial 2026 planning ranges, not live plant offers or official state averages. The two published price cards below apply only to their stated locations, dates, and scopes."
  },
  {
    question: "Why not use ZIP code pricing?",
    answer:
      "Reliable ZIP-level pricing requires live local plant and contractor feeds that do not exist publicly nationwide. Using regional bands to budget—and calling two nearby plants for current rates—gives a far more reliable number."
  },
  {
    question: "How do I calculate total asphalt cost for my state?",
    answer:
      "Estimate your tonnage from square footage and compacted thickness (about 55 sq ft per ton at 3 inches), then multiply by a current local per-ton material quote or select your region in the calculator below."
  },
  {
    question: "What is the price of blacktop per ton?",
    answer:
      "Blacktop is another common name for residential hot-mix asphalt, so it follows the same $85–$155 per ton material planning range. Confirm the mix and whether your quote is pickup, delivered, or installed."
  },
  {
    question: "Can Canadian or UK visitors use these estimates?",
    answer:
      "The quantity calculator and quote checklist work worldwide (switch to Metric for tonnes and square metres), while the dollar bands are U.S.-only planning ranges."
  }
];

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Asphalt Price Per Ton by State", href: "/asphalt-prices-by-state" }
];

const stateDetailLinks: Partial<Record<string, Route>> = {
  Texas: "/asphalt-prices-by-state/texas" as Route
};

const whyPricesVary = [
  {
    title: "Local plant pricing",
    text: "The closest asphalt plant and local aggregate supply can move material pricing quickly. Confirm current plant rates before budgeting."
  },
  {
    title: "Labor and paving season",
    text: "Shorter northern paving seasons and busy metro markets often raise installed bids because crews have tighter schedules."
  },
  {
    title: "Haul distance and diesel",
    text: "Hot mix asphalt cools during transit. Longer truck hauls, wait time, and fuel surcharges increase delivered cost per ton."
  },
  {
    title: "Minimum load and small jobs",
    text: "Ordering under 10–15 tons frequently triggers a small-load fee or minimum crew charge, raising the effective price per ton."
  },
  {
    title: "Base, removal, and access",
    text: "A per-ton material rate does not cover tear-out, soft-base repair, drainage grading, or tight residential access."
  }
] as const;

const localPriceSteps = [
  {
    title: "1. Calculate your tons first",
    text: "Enter your area and compacted depth below (1 ton covers ~55 sq ft at 3 inches) so plants quote your real load size."
  },
  {
    title: "2. Call 2–3 nearby asphalt plants",
    text: "Search \"hot mix asphalt plant near me\" for your city or county, and ask for current surface-mix pickup vs. delivered rates."
  },
  {
    title: "3. Compare written installed scopes",
    text: "For turnkey paving, send the same dimensions and checklist below to 2–3 contractors so base prep, thickness, and cleanup match."
  }
] as const;

const contractorQuestions = [
  "What mix and compacted thickness (in inches) are included?",
  "What is the material price per ton, and is there a minimum load or small-order charge?",
  "What are delivery, fuel surcharge, wait-time, and tax fees?",
  "For installation, are removal, base repair, grading, drainage, and cleanup included?",
  "How long is the quote valid, and when can the crew pave?"
] as const;

const relatedPages = [
  {
    href: "/hot-mix-asphalt-cost-per-ton",
    title: "Hot mix asphalt cost per ton",
    text: "Compare HMA mix types and plant pickup vs. delivered vs. installed scopes."
  },
  {
    href: "/asphalt-driveway-cost-by-state",
    title: "Driveway cost by state",
    text: "See 2026 installed driveway budgets (600–1,200 sq ft) across U.S. regions."
  },
  {
    href: "/asphalt-price-per-yard",
    title: "Asphalt price per yard",
    text: "Convert cubic yards to short tons (~2 tons/yd³) and compare unit rates."
  },
  {
    href: "/blacktop-cost-per-ton",
    title: "Blacktop cost per ton",
    text: "Estimate blacktop loads (10–20 ton trucks) and residential paving totals."
  },
  {
    href: "/asphalt-cost-per-square-foot",
    title: "Asphalt cost per sq ft",
    text: "Convert per-ton rates into 2\"–4\" per-square-foot paving ranges."
  },
  {
    href: "/asphalt-millings-calculator",
    title: "Asphalt millings calculator",
    text: "Estimate recycled asphalt (RAP) tons, cubic yards, and coverage."
  },
  {
    href: "/asphalt-driveway-cost-calculator",
    title: "Asphalt driveway cost calculator",
    text: "Turn your measured driveway size into tonnage and an installed budget."
  },
  {
    href: "/asphalt-contractor-guide",
    title: "Asphalt contractor guide",
    text: "Spot quote red flags and compare written bids line by line."
  }
] as const;

export default function AsphaltPricesByStatePage() {
  return (
    <>
      <StructuredData
        data={[
          breadcrumbSchema(breadcrumbs),
          webAppSchema({
            name: "Asphalt Price Per Ton Local Estimator",
            description: pageDescription,
            url: `${siteConfig.url}${path}`
          }),
          articleSchema({ name: "Asphalt Price Per Ton Near Me & by State (2026)", description: pageDescription, path }),
          webPageSchema({ name: "Asphalt Price Per Ton Near Me & by State (2026)", description: pageDescription, path }),
          faqSchema(faqs)
        ]}
      />

      <section className="px-4 pb-12 pt-6 sm:pt-8 lg:pt-10">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="max-w-3xl space-y-4">
            <Breadcrumbs items={breadcrumbs} />
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/80 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-950">
              <MapPinned className="h-3.5 w-3.5" />
              2026 U.S. Per-Ton Pricing &amp; Local Quote Guide
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
              Asphalt Price Per Ton Near Me &amp; by State (2026)
            </h1>
            <p className="text-lg leading-8 text-zinc-600">
              Compare 2026 U.S. regional asphalt planning ranges ($85–$155/ton material, $130–$240/ton installed),
              review published 2026 plant and county price cards, and calculate your local project total before calling
              nearby plants or paving contractors.
            </p>
          </div>

          <ContentCredentials path={path} />

          <DirectAnswer question="What is the average asphalt price per ton in 2026?">
            <p>
              For early 2026 budgeting across U.S. regions, hot-mix asphalt material runs roughly{" "}
              <strong className="font-semibold text-zinc-950">$85 to $155 per ton</strong> (national baseline{" "}
              <strong className="font-semibold text-zinc-950">$90–$140/ton</strong>) before trucking and paving labor,
              while installed asphalt paving typically spans{" "}
              <strong className="font-semibold text-zinc-950">$130 to $240 per ton</strong> (national baseline{" "}
              <strong className="font-semibold text-zinc-950">$140–$220/ton</strong>) depending on region, thickness,
              and site access. Published 2026 public price lists—such as Vermont plant pickup at $80–$89/ton and a
              Texas county delivered bid at $91–$109.75/ton—show how strongly pickup, delivery, and full installation
              differ. Because these bands are editorial planning estimates rather than live quotes at your address,
              calculate your tonnage below and request written rates from two or three plants or contractors near you.
            </p>
          </DirectAnswer>

          <StickySectionNav sections={quickNavSections} className="mt-2" />

          <section id="regional-table" className="scroll-mt-44 space-y-4">
            <div className="max-w-3xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-800">
                2026 Editorial Planning Bands
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
                2026 asphalt cost per ton by U.S. region
              </h2>
              <p className="text-sm leading-7 text-zinc-600">
                Use these planning ranges to sanity-check early budgets. They are broad editorial estimates—not live
                plant quotes or official state averages. Always replace the default rate with a current local quote.
              </p>
            </div>
            <p className="text-xs text-zinc-500 sm:hidden">Swipe the table left or right to see every column.</p>
            <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead className="bg-zinc-50 text-xs uppercase tracking-[0.14em] text-zinc-500">
                  <tr>
                    <th className="px-4 py-3 font-medium">U.S. Region</th>
                    <th className="px-4 py-3 font-medium">Material Only (per ton)</th>
                    <th className="px-4 py-3 font-medium">Installed Paving (per ton)</th>
                    <th className="px-4 py-3 font-medium">Example States</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {regionalPriceRows.map((row) => {
                    const pricing = regionPricing[row.region];
                    return (
                      <tr key={row.region} className={row.region === "national" ? "bg-amber-50/40" : undefined}>
                        <td className="px-4 py-3 font-medium text-zinc-950">{row.label}</td>
                        <td className="px-4 py-3 text-zinc-700">
                          {formatCurrency(pricing.asphaltMaterialLow)} – {formatCurrency(pricing.asphaltMaterialHigh)} / ton
                        </td>
                        <td className="px-4 py-3 text-zinc-700">
                          {formatCurrency(pricing.asphaltInstalledLow)} – {formatCurrency(pricing.asphaltInstalledHigh)} / ton
                        </td>
                        <td className="px-4 py-3 text-zinc-600">{row.sampleStates}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="text-xs leading-6 text-zinc-500">
              Assumptions: 145 lb/ft³ planning density (1 ton covers ~83 sq ft at 2&quot; or ~55 sq ft at 3&quot; before
              waste). Base repair, tear-out, drainage, and small-load minimums can push installed quotes higher.{" "}
              <Link href="/methodology" className="font-medium text-amber-800 underline underline-offset-4">
                Read full methodology &amp; sources
              </Link>
              .
            </p>
          </section>

          <section id="local-estimator" className="scroll-mt-44 space-y-4">
            <div className="max-w-3xl space-y-2">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-amber-700">
                <Calculator className="h-4 w-4" />
                Local price calculator
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
                Estimate asphalt cost with your region or local plant quote
              </h2>
              <p className="text-sm leading-7 text-zinc-600">
                Select your U.S. region for a 2026 planning range, or enter a supplier&apos;s current per-ton material
                quote in the custom price field to price your exact square footage.
              </p>
            </div>
            <AsphaltCalculator
              mode="asphalt"
              defaultValues={{ areaSqFt: 800, thicknessInches: 3, wastePercent: 7, region: "national" }}
            />
          </section>

          <section id="price-examples" className="scroll-mt-44 space-y-5">
            <div className="max-w-3xl space-y-3">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
                Verified 2026 published price examples (real public sources)
              </h2>
              <p className="text-sm leading-7 text-zinc-600">
                Checked November 2026. These public price lists illustrate real plant-pickup and delivered bid scopes;
                they are not nationwide averages or guaranteed retail offers at your address.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="h-full border-zinc-200">
                <CardContent className="flex h-full flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-800">Plant pickup example</p>
                    <h3 className="font-semibold text-zinc-950">Vermont: $80–$89/ton at the plant</h3>
                    <p className="text-sm leading-6 text-zinc-600">
                      Pike Industries lists $80–$89 per ton for standard 3/8-inch surface mix at its listed Vermont
                      plants, effective April 1, 2026. Prices are material-only at the plant and subject to change.
                    </p>
                  </div>
                  <a
                    className="inline-block text-sm font-medium text-amber-800 underline underline-offset-4 hover:text-amber-900"
                    href="https://pikeindustries.com/wp-content/uploads/2025/04/2026-HMA-Price-Cards-VT.pdf"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Pike&apos;s 2026 VT price card (PDF)
                  </a>
                </CardContent>
              </Card>
              <Card className="h-full border-zinc-200">
                <CardContent className="flex h-full flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-800">Delivered bid example</p>
                    <h3 className="font-semibold text-zinc-950">Grayson County, TX: $91–$109.75/ton delivered</h3>
                    <p className="text-sm leading-6 text-zinc-600">
                      The county&apos;s 2026 bid tabulation lists $91–$109.75 per ton for hot mix/hot lay delivered to its
                      Sherman precinct from three bidders. Public municipal bids use bulk terms and are not residential
                      quotes.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <a
                      className="inline-block text-sm font-medium text-amber-800 underline underline-offset-4 hover:text-amber-900"
                      href="https://www.co.grayson.tx.us/page/open/3539/0/2026-03%20ASPHALT%20MATERIALS%20BID%20TABULATION%20-%20STATUS%20CLOSED"
                      target="_blank"
                      rel="noreferrer"
                    >
                      View the 2026 county bid tabulation
                    </a>
                    <p>
                      <Link
                        href="/asphalt-prices-by-state/texas"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-700 hover:text-amber-900"
                      >
                        See full 2026 Texas asphalt price guide
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          <section id="state-bands" className="scroll-mt-44 space-y-5">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-amber-700">
                <BookOpen className="h-4 w-4" /> All 50 states by planning band
              </div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950">
                Find your state&apos;s 2026 planning range
              </h2>
              <p className="mt-3 text-sm leading-7 text-zinc-600">
                Each group shows the matching regional planning band from the calculator above. Need full installed
                driveway totals (600–1,200 sq ft) instead of per-ton rates? See{" "}
                <Link href="/asphalt-driveway-cost-by-state" className="font-medium text-amber-800 underline underline-offset-4">
                  asphalt driveway cost by state
                </Link>
                .
              </p>
              <p className="mt-3 text-sm leading-7 text-zinc-600">
                For a small order,{" "}
                <a href="#local-estimator" className="font-medium text-amber-800 underline underline-offset-4">
                  estimate your tonnage
                </a>
                {" "}before calling the plant with your quantity and mix type. Ask about the minimum truckload and
                whether the per-ton quote is for pickup at the plant (FOB) or delivery to your site.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {stateBuckets.map((bucket) => {
                const pricing = regionPricing[bucket.region];
                return (
                  <Card key={bucket.label} className="border-zinc-200">
                    <CardContent className="space-y-4">
                      <div>
                        <h3 className="text-lg font-semibold text-zinc-950">{bucket.label}</h3>
                        <p className="mt-1 text-xs font-medium text-amber-800">
                          Material: {formatCurrency(pricing.asphaltMaterialLow)}–{formatCurrency(pricing.asphaltMaterialHigh)}/ton
                          {" · "}Installed: {formatCurrency(pricing.asphaltInstalledLow)}–{formatCurrency(pricing.asphaltInstalledHigh)}/ton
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

          <section id="why-vary" className="scroll-mt-44 space-y-5">
            <div className="max-w-3xl">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
                Why asphalt price per ton varies near you
              </h2>
              <p className="mt-3 text-sm leading-7 text-zinc-600">
                Two properties 30 miles apart can receive different per-ton quotes because paving is tied to plant
                proximity, aggregate costs, truck time, and seasonal crew schedules.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {whyPricesVary.map((item) => (
                <Card key={item.title} className="border-zinc-200">
                  <CardContent className="space-y-2">
                    <p className="text-base font-medium text-zinc-950">{item.title}</p>
                    <p className="text-sm leading-6 text-zinc-600">{item.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section id="contractor-quotes" className="scroll-mt-44 space-y-5">
            <div className="max-w-3xl space-y-3">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
                How to check asphalt plant prices near you (3 steps + template)
              </h2>
              <p className="text-sm leading-7 text-zinc-600">
                Because local plants do not publish live retail feeds by ZIP code, calling or emailing two or three
                nearby providers with identical specs is the fastest way to get an accurate local price per ton.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {localPriceSteps.map((item) => (
                <Card key={item.title} className="border-zinc-200 bg-zinc-50">
                  <CardContent className="space-y-2">
                    <p className="text-base font-medium text-zinc-950">{item.title}</p>
                    <p className="text-sm leading-6 text-zinc-600">{item.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <Card className="border-zinc-200 bg-zinc-50">
                <CardContent className="space-y-3">
                  <h3 className="font-semibold text-zinc-950">Copyable local quote request template</h3>
                  <div className="select-text whitespace-pre-line rounded-lg border border-zinc-200 bg-white p-4 text-sm leading-7 text-zinc-700">{`Hello, I would like a quote for an asphalt project in [city / ZIP code].

Project: [driveway, parking pad, or private lane]
Area: [square feet or length × width]
Compacted asphalt thickness: [inches, e.g., 3 in]
Estimated quantity: [tons from calculator above]
Existing surface and prep needed: [gravel / old asphalt / unknown]
Requested scope: [plant pickup / delivered material / turnkey installation]
Preferred timing: [date or flexible]

Please itemize the mix and material price per ton, minimum load, delivery and fuel fees, and tax. For installation, please specify removal, base repair, grading, drainage, and cleanup. How long is the quote valid?`}</div>
                  <a href="#local-estimator" className="inline-flex items-center gap-2 text-sm font-medium text-amber-700">
                    Calculate your tons first <ArrowRight className="h-4 w-4" />
                  </a>
                </CardContent>
              </Card>
              <Card className="border-zinc-200">
                <CardContent className="space-y-3">
                  <h3 className="font-semibold text-zinc-950">5 checks before comparing per-ton quotes</h3>
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-zinc-600">
                    {contractorQuestions.map((question) => (
                      <li key={question}>{question}</li>
                    ))}
                  </ul>
                  <p className="text-sm leading-6 text-zinc-600">
                    A delivered material quote is not an installed price. Ask a contractor to inspect base support and
                    drainage on site before locking in a full project budget.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          <section id="related-tools" className="scroll-mt-44 space-y-5">
            <div className="max-w-3xl">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
                Related calculators &amp; 2026 cost guides
              </h2>
              <p className="mt-3 text-sm leading-7 text-zinc-600">
                Compare unit prices, convert yards to tons, or price a specific driveway or millings scope.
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

          <section id="faq" className="scroll-mt-44 space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Common questions</h2>
            <FaqAccordion items={faqs} defaultOpenIndex={0} />
          </section>

          <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-amber-700">
            Back to the main asphalt calculator
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
