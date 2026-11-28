import Link from "next/link";
import type { Route } from "next";

import { ArrowRight, BookOpen, MapPin, ShieldCheck, Sparkles } from "lucide-react";

import { AsphaltCalculator } from "@/components/calculator/asphalt-calculator";
import { ContentCredentials } from "@/components/content/content-credentials";
import { DirectAnswer } from "@/components/content/direct-answer";
import { FaqAccordion } from "@/components/content/faq-accordion";
import { StickySectionNav } from "@/components/content/sticky-section-nav";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { Card, CardContent } from "@/components/ui/card";
import { StructuredData } from "@/components/seo/structured-data";
import { computeAsphaltEstimate, formatCurrency, formatDecimal } from "@/lib/calculator/formulas";
import { buildMetadata, breadcrumbSchema, faqSchema, webAppSchema, webPageSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const pageDescription =
  "Free 2026 asphalt & blacktop driveway cost calculator: estimate tonnage and installed cost for 1-car, 2-car, or custom driveways by thickness and U.S. region.";

export const metadata = buildMetadata({
  title: "Asphalt Driveway Cost Calculator (2026): Instant Budget",
  description: pageDescription,
  path: "/asphalt-driveway-cost-calculator"
});

const quickNav = [
  { label: "What it covers", href: "#covers" },
  { label: "Driveway types", href: "#types" },
  { label: "Price drivers", href: "#drivers" },
  { label: "Quote checklist", href: "#checklist" },
  { label: "Related pages", href: "#related-tools" },
  { label: "FAQ", href: "#faq" }
] as const;

const quickNavSections = quickNav.map((item) => ({ id: item.href, label: item.label }));

const faqs = [
  {
    question: "Are the calculator results exact?",
    answer:
      "No. Prices still vary by city, season, fuel cost, contractor availability, and site conditions."
  },
  {
    question: "What does this page estimate?",
    answer: "It estimates material and installed cost for a typical asphalt driveway project using a simple pricing model."
  },
  {
    question: "Why is the result a range?",
    answer: "Driveway prices move with labor, prep work, and site access, so a range is more honest than a single number."
  },
  {
    question: "Can I use it for a parking pad?",
    answer: "Yes. Enter the pad area and thickness you expect to see a rough cost range."
  },
  {
    question: "Should I compare it with the tonnage calculator?",
    answer: "Yes. The tonnage page helps you check the material quantity before you compare installed pricing."
  },
  {
    question: "Can I use this driveway calculator outside the U.S.?",
    answer:
      "Yes for quantity planning. Default price ranges are U.S.-based, so outside the U.S. enter your local price per ton or tonne."
  },
  {
    question: "Is asphalt called tarmac in the UK?",
    answer:
      "Many UK homeowners say tarmac for a driveway surface. This calculator can still help, but use local tarmac pricing and metric tonnes when you compare quotes."
  },
  {
    question: "Is blacktop the same as asphalt?",
    answer:
      "Yes for most residential driveway estimates. Blacktop is a common name for asphalt, so the same area, thickness, tonnage, and cost calculation applies."
  },
  {
    question: "What should I ask a contractor before hiring?",
    answer:
      "Ask what thickness is included, whether the base will be repaired, how drainage is handled, what unit price is used, and whether cleanup is included."
  }
];

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Asphalt Driveway Cost Calculator", href: "/asphalt-driveway-cost-calculator" }
];

const drivewayTypes = [
  {
    title: "New driveway",
    text:
      "A new build often needs grading and base prep before the asphalt goes down. It is the cleanest fit for a full driveway estimate."
  },
  {
    title: "Overlay",
    text:
      "An overlay works when the existing surface is still serviceable. It can be a good value, but the base still needs a careful look."
  },
  {
    title: "Repair and resurface",
    text:
      "If the old driveway has soft spots or broken edges, the quote should include repair work before the new layer is installed."
  }
] as const;

const priceDrivers = [
  {
    title: "Thickness",
    text: "More thickness means more asphalt, so this is one of the clearest ways the quote moves up."
  },
  {
    title: "Base condition",
    text: "A weak or uneven base adds grading, stone, patching, or removal work before the new surface can be installed."
  },
  {
    title: "Access and haul distance",
    text: "If the crew has to work around tight access, staging limits, or a long material haul, labor time can climb."
  },
  {
    title: "Region",
    text: "Local labor rates, weather, asphalt plant access, and seasonal demand all change the pricing band."
  }
] as const;

const projectScopeCards = [
  {
    title: "New installation",
    text:
      "Use this when the driveway needs a prepared base before asphalt is installed. This is the cleanest scope for a new-build estimate."
  },
  {
    title: "Overlay or resurfacing",
    text:
      "Use this only when the existing driveway and base are still sound. It is usually cheaper, but it should not hide drainage or base problems."
  },
  {
    title: "Full replacement",
    text:
      "Use this when old asphalt must be removed or the base needs rebuilding. Removal and disposal can push the quote higher."
  }
] as const;

const drivewayEstimateRows = [
  {
    size: "Small 1-car driveway (400 sq ft)",
    areaSqFt: 400,
    note: "Often hits contractor minimum job charges ($1,500–$2,500+)"
  },
  {
    size: "Compact 2-car driveway (600 sq ft)",
    areaSqFt: 600,
    note: "Common suburban townhouse or short driveway"
  },
  {
    size: "Standard 2-car driveway (800 sq ft)",
    areaSqFt: 800,
    note: "Typical 20 × 40 ft residential driveway"
  },
  {
    size: "Large driveway or pad (1,200 sq ft)",
    areaSqFt: 1200,
    note: "2–3 car drive or turnaround; compare base prep separately"
  }
] as const;

const relatedPages = [
  {
    href: "/asphalt-driveway-cost-by-state",
    title: "Driveway cost by state",
    text: "Compare 2026 installed driveway budgets (600–1,200 sq ft) across U.S. regions."
  },
  {
    href: "/asphalt-driveway-replacement-cost-calculator",
    title: "Driveway replacement cost",
    text: "Separate removal, base repair, and new paving into one editable estimate."
  },
  {
    href: "/asphalt-driveway-resurfacing-cost-calculator",
    title: "Driveway resurfacing cost",
    text: "Estimate preparation, spot repair, and a new 1.5\"–2\" asphalt overlay."
  },
  {
    href: "/asphalt-driveway-thickness",
    title: "Driveway thickness guide",
    text: "Compare 2\", 3\", and 4\" compacted depths and base requirements."
  },
  {
    href: "/asphalt-prices-by-state",
    title: "Asphalt price per ton by state",
    text: "Check 2026 per-ton plant pricing bands and local quote templates."
  },
  {
    href: "/asphalt-cost-per-square-foot",
    title: "Asphalt cost per square foot",
    text: "See 2026 per-sq-ft ranges across 2\" to 4\" compacted depths."
  },
  {
    href: "/asphalt-contractor-guide",
    title: "Asphalt contractor guide",
    text: "Compare written quote scope and spot red flags before hiring."
  },
  {
    href: "/tar-and-chip-driveway-cost-calculator",
    title: "Tar and chip driveway cost",
    text: "Compare hot-mix asphalt with a $2–$5/sq ft chip seal driveway."
  }
] as const;

export default function AsphaltDrivewayCostPage() {
  return (
    <>
      <StructuredData
        data={[
          breadcrumbSchema(breadcrumbs),
          webAppSchema({
            name: "Asphalt Driveway Cost Calculator",
            description: pageDescription,
            url: `${siteConfig.url}/asphalt-driveway-cost-calculator`
          }),
          webPageSchema({ name: "Asphalt Driveway Cost Calculator", description: pageDescription, path: "/asphalt-driveway-cost-calculator" }),
          faqSchema(faqs)
        ]}
      />

      <section className="px-4 pb-12 pt-6 sm:pt-8 lg:pt-10">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="max-w-3xl space-y-4">
            <Breadcrumbs items={breadcrumbs} />
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/80 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-950">
              <Sparkles className="h-3.5 w-3.5" />
              Driveway pricing in one place
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
              Asphalt Driveway Cost Calculator
            </h1>
            <p className="text-lg leading-8 text-zinc-600">
              Enter the size of the driveway, pick a thickness, and get a rough asphalt or blacktop material and
              installed range you can use before asking for a quote.
            </p>
            <p className="text-sm leading-6 text-zinc-600">
              Default pricing uses broad 2026 U.S. ranges. Outside the U.S.? Enter a local rate per tonne, or use our{" "}
              <Link href="/tarmac-driveway-cost-calculator" className="font-medium text-amber-800 underline underline-offset-4">
                tarmac driveway cost calculator
              </Link>{" "}
              for metric m² and UK quote planning.
            </p>
            <div className="flex flex-wrap gap-3 text-sm text-zinc-600">
              <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 shadow-sm">
                <MapPin className="h-3.5 w-3.5 text-amber-600" />
                Region aware
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 shadow-sm">
                <ShieldCheck className="h-3.5 w-3.5 text-amber-600" />
                Cost range
              </span>
            </div>
          </div>

          <ContentCredentials path="/asphalt-driveway-cost-calculator" />

          <DirectAnswer question="How much does an asphalt driveway cost in 2026?">
            <p>
              In 2026 U.S. planning ranges, paving a standard{" "}
              <strong className="font-semibold text-zinc-950">2-car asphalt driveway (600–800 sq ft at 3 inches compacted)</strong>{" "}
              takes roughly 11.6–15.5 tons (with 7% waste), putting the installed surface planning range around{" "}
              <strong className="font-semibold text-zinc-950">$1,630–$3,410</strong> nationally ($2.70–$4.25/sq ft)
              before old driveway tear-out, deep gravel base rebuilds, drainage fixes, or regional labor premiums. Use
              the calculator below to switch between new installation, overlay, and full replacement—or enter your
              local plant rate.
            </p>
          </DirectAnswer>

          <AsphaltCalculator mode="asphalt" defaultValues={{ areaSqFt: 800, thicknessInches: 3, wastePercent: 7, region: "national" }} />

          <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.85fr)]">
            <div className="space-y-5">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-amber-700">
                  <BookOpen className="h-4 w-4" />
                  Project type
                </div>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950">
                  Driveway estimates change when the scope changes
                </h2>
                <p className="mt-3 text-sm leading-7 text-zinc-600">
                  A new driveway, overlay, and full replacement are not the same job. Use the project type control in
                  the calculator so the installed range better matches the quote you expect.
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {projectScopeCards.map((item) => (
                  <Card key={item.title} className="border-zinc-200">
                    <CardContent className="space-y-2">
                      <p className="text-base font-medium text-zinc-950">{item.title}</p>
                      <p className="text-sm leading-6 text-zinc-600">{item.text}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <Card className="relative overflow-hidden border-zinc-950 bg-zinc-950 shadow-soft">
              <div className="absolute inset-x-0 top-0 h-1 bg-amber-500" />
              <CardContent className="space-y-3 pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Quick answer</p>
                <h2 className="text-2xl font-semibold tracking-tight text-white">Most driveway estimates need size, thickness, and scope.</h2>
                <p className="text-sm leading-6 text-zinc-300">
                  If a contractor only gives one total, ask what thickness, base work, removal, drainage, and cleanup
                  are included before comparing it with another bid.
                </p>
              </CardContent>
            </Card>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
              2026 asphalt driveway cost examples (3&quot; compacted, U.S. national baseline)
            </h2>
            <p className="text-sm leading-7 text-zinc-600">
              Calculated at 145 lb/ft³ density with 7% waste using our national planning band ($90–$140/ton material,
              $140–$220/ton installed). Editorial planning ranges—confirm removal, base prep, and local minimums on site.
            </p>
            <p className="text-xs text-zinc-500 sm:hidden">Swipe the table left or right to compare every column.</p>
            <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead className="bg-zinc-50 text-xs uppercase tracking-[0.14em] text-zinc-500">
                  <tr>
                    <th className="px-4 py-3 font-medium">Driveway size</th>
                    <th className="px-4 py-3 font-medium">Tons needed (3&quot; + 7%)</th>
                    <th className="px-4 py-3 font-medium">Material planning band</th>
                    <th className="px-4 py-3 font-medium">Installed surface band</th>
                    <th className="px-4 py-3 font-medium">Planning note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {drivewayEstimateRows.map((row) => {
                    const est = computeAsphaltEstimate({
                      areaSqFt: row.areaSqFt,
                      thicknessInches: 3,
                      wastePercent: 7,
                      region: "national"
                    });
                    return (
                      <tr key={row.size}>
                        <td className="px-4 py-3 font-medium text-zinc-950">{row.size}</td>
                        <td className="px-4 py-3 text-zinc-700">{formatDecimal(est.tons, 1)} tons</td>
                        <td className="px-4 py-3 text-zinc-600">
                          {formatCurrency(est.materialLow)}–{formatCurrency(est.materialHigh)}
                        </td>
                        <td className="px-4 py-3 font-medium text-zinc-900">
                          {formatCurrency(est.installedLow)}–{formatCurrency(est.installedHigh)}
                        </td>
                        <td className="px-4 py-3 text-zinc-600">{row.note}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <StickySectionNav sections={quickNavSections} className="mt-2" />

          <section className="grid gap-4 md:grid-cols-3">
            {[
              ["Compare the full job", "Ask each contractor to list thickness, base work, drainage, and cleanup."],
              ["Use local prices", "Enter a supplier price per ton or tonne when you have one."],
              ["Check site conditions", "Access, base repairs, removal, and minimum charges can change the final price."]
            ].map(([title, text]) => (
              <Card key={title} className="border-zinc-200 bg-zinc-50">
                <CardContent className="space-y-2">
                  <p className="text-base font-medium text-zinc-950">{title}</p>
                  <p className="text-sm leading-6 text-zinc-600">{text}</p>
                </CardContent>
              </Card>
            ))}
          </section>


          <section id="covers" className="scroll-mt-44 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.8fr)]">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-amber-700">
                <BookOpen className="h-4 w-4" />
                What it covers
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">A driveway quote should read like a plan, not a guess</h2>
              <div className="space-y-3 text-sm leading-7 text-zinc-600">
                <p>
                  Enter the driveway size, thickness, and project type to see the estimated asphalt quantity and
                  installed price range.
                </p>
                <p>
                  Bring those same measurements to every contractor so you can compare like-for-like quotes.
                </p>
              </div>
            </div>
            <Card className="border-zinc-200">
              <CardContent className="space-y-3">
                <p className="text-base font-medium text-zinc-950">Before you request quotes</p>
                <p className="text-sm leading-6 text-zinc-600">
                  Confirm the compacted thickness, base work, drainage, and cleanup during the site visit.
                </p>
              </CardContent>
            </Card>
          </section>

          <section id="types" className="scroll-mt-44 space-y-5">
            <div className="max-w-3xl">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Common driveway types</h2>
              <p className="mt-3 text-sm leading-7 text-zinc-600">
                Two driveways can have the same footprint and still need a different budget. These are the common
                scopes most homeowners compare.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {drivewayTypes.map((item) => (
                <Card key={item.title} className="border-zinc-200">
                  <CardContent className="space-y-2">
                    <p className="text-base font-medium text-zinc-950">{item.title}</p>
                    <p className="text-sm leading-6 text-zinc-600">{item.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section id="drivers" className="scroll-mt-44 space-y-5">
            <div className="max-w-3xl">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">What changes the driveway price</h2>
              <p className="mt-3 text-sm leading-7 text-zinc-600">
                If two quotes do not match, the cause is usually one of these four things: thickness, base condition,
                access, or region. That is why a range is more useful than a single number.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {priceDrivers.map((item) => (
                <Card key={item.title} className="border-zinc-200">
                  <CardContent className="space-y-2">
                    <p className="text-base font-medium text-zinc-950">{item.title}</p>
                    <p className="text-sm leading-6 text-zinc-600">{item.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section id="checklist" className="scroll-mt-44 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.8fr)]">
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">What a good quote should include</h2>
              <div className="space-y-3 text-sm leading-7 text-zinc-600">
                <p>Look for a clear thickness, base prep, access note, and cleanup line so you know what the number covers.</p>
                <p>
                  If one bid is far lower than the others, check whether it skipped repair work or used a thinner build-up. The
                  cheapest number is not always the most complete one.
                </p>
                <p>
                  Ask every contractor to quote the same area, thickness, and base repair work so the totals are comparable.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/asphalt-cost-guide" className="inline-flex items-center gap-2 text-sm font-medium text-amber-700">
                  Read the cost guide
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/asphalt-contractor-guide" className="inline-flex items-center gap-2 text-sm font-medium text-amber-700">
                  Compare contractor quotes
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <Card className="border-zinc-200">
              <CardContent className="space-y-3">
                <p className="text-base font-medium text-zinc-950">Ask for these line items</p>
                <ul className="space-y-2 text-sm leading-6 text-zinc-600">
                  <li>Thickness and tonnage</li>
                  <li>Base repair or grading work</li>
                  <li>Access, haul distance, and cleanup</li>
                  <li>Material-only and installed pricing</li>
                </ul>
              </CardContent>
            </Card>
          </section>

          <section id="related-tools" className="scroll-mt-44 space-y-5">
            <div className="max-w-3xl">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Check the estimate from every angle</h2>
              <p className="mt-3 text-sm leading-7 text-zinc-600">
                Review the material quantity, regional price, surface options, and contractor scope before choosing a bid.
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

          <Link href="/asphalt-tonnage-calculator" className="inline-flex items-center gap-2 text-sm font-medium text-amber-700">
            Need only the tonnage?
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
