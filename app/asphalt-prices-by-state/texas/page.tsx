import Link from "next/link";
import type { Route } from "next";

import { ArrowRight, Calculator, FileText, MapPinned, Truck } from "lucide-react";

import { AsphaltCalculator } from "@/components/calculator/asphalt-calculator";
import { ContentCredentials } from "@/components/content/content-credentials";
import { DirectAnswer } from "@/components/content/direct-answer";
import { FaqAccordion } from "@/components/content/faq-accordion";
import { StickySectionNav } from "@/components/content/sticky-section-nav";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { StructuredData } from "@/components/seo/structured-data";
import { Card, CardContent } from "@/components/ui/card";
import { computeAsphaltEstimate, formatCurrency, formatDecimal } from "@/lib/calculator/formulas";
import { regionPricing } from "@/lib/calculator/regional-prices";
import { articleSchema, buildMetadata, breadcrumbSchema, faqSchema, webAppSchema, webPageSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const path = "/asphalt-prices-by-state/texas";

const pageDescription =
  "2026 Texas asphalt cost per ton guide: $88–$132/ton material and $135–$210/ton installed South Central bands, verified 2026 Texas county bid tabs ($65–$123/ton), and TX driveway calculator.";

export const metadata = buildMetadata({
  title: "Texas Asphalt Price Per Ton (2026): $88–$132 Planning Range & County Bids",
  description: pageDescription,
  path
});

const txPricing = regionPricing.southCentral;

const quickNav = [
  { label: "2026 TX summary", href: "#tx-summary" },
  { label: "Texas calculator", href: "#tx-calculator" },
  { label: "2026 county bids", href: "#tx-public-bids" },
  { label: "TX driveway budgets", href: "#tx-driveway-budgets" },
  { label: "Texas cost factors", href: "#tx-cost-factors" },
  { label: "Quote template", href: "#tx-quote-template" },
  { label: "Related tools", href: "#related-tools" },
  { label: "FAQ", href: "#faq" }
] as const;

const quickNavSections = quickNav.map((item) => ({ id: item.href, label: item.label }));

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Asphalt Price Per Ton by State", href: "/asphalt-prices-by-state" },
  { label: "Texas", href: path }
];

const coloradoPdfUrl =
  "https://www.co.colorado.tx.us/upload/page/6184/Bids/Road%20and%20Bridge%202026/Road%20Materials%20Bid%20Tabulation%202026%20-%20Colorado%20Co.pdf";

const graysonPdfUrl =
  "https://www.co.grayson.tx.us/page/open/3539/0/2026-03%20ASPHALT%20MATERIALS%20BID%20TABULATION%20-%20STATUS%20CLOSED";

const txdotUrl =
  "https://www.txdot.gov/business/road-bridge-maintenance/contract-letting/bid-items-and-index.html";

const publicBidRows = [
  {
    source: "Colorado County, TX (Southeast TX · Apr 2026 – Mar 2027)",
    mix: "Hot Mix Type D (Item 17)",
    pickup: "$65.00 – $90.00 / ton",
    delivered: "$93.00 – $98.00 / ton",
    notes: "FOB plants at New Braunfels ($65) and New Taiton ($90); bulk freight $0.26–$0.30/ton/mile."
  },
  {
    source: "Colorado County, TX (Southeast TX · Apr 2026 – Mar 2027)",
    mix: "Hot Mix Asphalt (Item 14)",
    pickup: "$69.00 – $98.00 / ton",
    delivered: "$97.00 – $122.95 / ton",
    notes: "4 bidders across Precincts 1–4; FOB plants in New Braunfels, Hempstead ($95), and New Taiton."
  },
  {
    source: "Colorado County, TX (Southeast TX · Apr 2026 – Mar 2027)",
    mix: "Cold Mix Type D & Type IV",
    pickup: "$78.00 – $110.00 / ton",
    delivered: "$121.13 – $138.00 / ton",
    notes: "Dabney ($78 FOB Type D, fuel surcharge applies) and Hempstead ($110 FOB Type IV)."
  },
  {
    source: "Grayson County, TX (North TX · 2026-03 Tabulation)",
    mix: "Hot Mix / Hot Lay",
    pickup: "$81.00 – $96.75 / ton",
    delivered: "$91.00 – $114.75 / ton",
    notes: "3 bidders across Sherman, Denison, Whitesboro, Pottsboro & Gordonville (<20–52 mi haul). Reynolds and Austin Asphalt listed delivery minimums of 12 and 22 short tons, respectively. RK Hall left its delivery minimum blank."
  },
  {
    source: "Grayson County, TX (North TX · 2026-03 Tabulation)",
    mix: "Hot Mix / Cold Lay & High Performance Cold Mix",
    pickup: "$74.00 – $140.00 / ton",
    delivered: "$103.00 – $163.00 / ton",
    notes: "Regional delivered rates ($115–$135 FOB high-perf); 443–470 mi long-haul reached $175.89–$228.10/ton."
  }
] as const;

const txDrivewaySizes = [
  { label: "600 sq ft (50 × 12 ft single-car / parking pad)", areaSqFt: 600 },
  { label: "800 sq ft (40 × 20 ft standard residential driveway)", areaSqFt: 800 },
  { label: "1,200 sq ft (60 × 20 ft two-car driveway)", areaSqFt: 1200 },
  { label: "2,400 sq ft (200 × 12 ft rural ranch / access lane)", areaSqFt: 2400 }
] as const;

const txCostDrivers = [
  {
    title: "Haul distance & metro traffic",
    text: "2026 Texas county tabs show an $18–$30+/ton gap between FOB plant pickup and delivered road bids. Longer hauls or congested DFW, Houston, Austin, and San Antonio corridors add truck cycle costs."
  },
  {
    title: "Expansive Texas clay & limestone base",
    text: "Blackland and Gulf Coast expansive clays often need 4\"–6\"+ compacted crushed limestone flex base or stabilization before hot-mix paving. Base rebuilds are priced outside raw per-ton asphalt rates."
  },
  {
    title: "Summer heat & Type D surface mixes",
    text: "Texas driveways frequently specify dense-graded TxDOT Type D mix. Warm weather supports a long annual paving season, while summer heat requires prompt breakdown rolling before cooling or over-stress."
  },
  {
    title: "Minimum load fees (12–25 tons)",
    text: "Even bulk county contracts list 12-ton to 25-ton minimum quantities on asphalt deliveries. Residential pads under 10–12 tons frequently trigger small-load trucking or minimum crew mobilization charges."
  },
  {
    title: "Hot mix vs. cold mix vs. millings (RAP)",
    text: "Texas county bid tabs show cold-mix patching runs $25–$60+/ton above hot mix. For long ranch drives, compare new hot mix with asphalt millings or chip seal before locking a scope."
  }
] as const;

const txContractorChecks = [
  "Is the quoted surface mix TxDOT Type D (or equivalent fine residential HMA) at a specified compacted depth in inches?",
  "Does the per-ton figure reflect plant pickup, delivered dump-truck material, or full turnkey paving and compaction?",
  "What is the minimum load size (many Texas plants apply small-order surcharges below 10–15 tons) and haul fee?",
  "Are old driveway tear-out, crushed limestone base grading, culvert work, and drainage slope itemized separately?",
  "How many days is the material price valid, and what crew mobilization window applies?"
] as const;

const relatedPages = [
  {
    href: "/asphalt-prices-by-state",
    title: "Asphalt price per ton by state",
    text: "Compare South Central Texas planning bands against all 50 states and Northeast, Midwest, and West ranges."
  },
  {
    href: "/asphalt-driveway-cost-by-state",
    title: "Asphalt driveway cost by state",
    text: "Benchmark full 600–1,200 sq ft installed driveway budgets across U.S. regions."
  },
  {
    href: "/hot-mix-asphalt-cost-per-ton",
    title: "Hot mix asphalt cost per ton",
    text: "Understand surface vs. base mix grades and plant-pickup vs. delivered vs. installed pricing."
  },
  {
    href: "/asphalt-driveway-cost-calculator",
    title: "Asphalt driveway cost calculator",
    text: "Estimate tonnage, material cost, and full installation for new builds, overlays, and replacements."
  },
  {
    href: "/asphalt-millings-calculator",
    title: "Asphalt millings (RAP) calculator",
    text: "Price recycled asphalt millings for long rural Texas lanes and ranch driveways."
  },
  {
    href: "/tar-and-chip-driveway-cost-calculator",
    title: "Tar and chip driveway cost",
    text: "Compare chip seal per-square-foot costs as a common rural Texas alternative."
  }
] as const;

const faqs = [
  {
    question: "How much does asphalt cost per ton in Texas in 2026?",
    answer: `For 2026 planning, our South Central band places Texas asphalt material around ${formatCurrency(txPricing.asphaltMaterialLow)}–${formatCurrency(txPricing.asphaltMaterialHigh)} per ton and installed paving around ${formatCurrency(txPricing.asphaltInstalledLow)}–${formatCurrency(txPricing.asphaltInstalledHigh)} per ton. Verified 2026 Texas county bid tabulations show bulk FOB plant pickup as low as $65–$98/ton (Colorado County Type D and general hot mix) and county-delivered hot mix at $91–$122.95/ton, while small residential installs carry higher per-ton labor and mobilization shares.`
  },
  {
    question: "Why do Texas county bid tabulations list lower prices than driveway quotes?",
    answer:
      "Public county road contracts in Texas buy bulk municipal tonnage (often 12–25+ tons per haul under annual term pricing) for material-only pickup or precinct tailgating. A homeowner quote covers smaller loads, crew labor, pavers, rollers, base prep, edge cleanup, and contractor overhead."
  },
  {
    question: "How much does an 800 or 1,200 sq ft asphalt driveway cost in Texas?",
    answer: (() => {
      const est800 = computeAsphaltEstimate({
        areaSqFt: 800,
        thicknessInches: 3,
        wastePercent: 7,
        region: "southCentral"
      });
      const est1200 = computeAsphaltEstimate({
        areaSqFt: 1200,
        thicknessInches: 3,
        wastePercent: 7,
        region: "southCentral"
      });
      return `At 3 inches compacted with 7% waste, an 800 sq ft Texas driveway uses about ${formatDecimal(est800.tons, 1)} tons (${formatCurrency(est800.installedLow)}–${formatCurrency(est800.installedHigh)} installed planning range), and a 1,200 sq ft two-car driveway uses about ${formatDecimal(est1200.tons, 1)} tons (${formatCurrency(est1200.installedLow)}–${formatCurrency(est1200.installedHigh)} installed) before old-surface removal or new limestone base construction.`;
    })()
  },
  {
    question: "What is TxDOT Type D asphalt mix for Texas driveways?",
    answer:
      "Type D is a dense-graded fine hot-mix surface specification commonly used on residential driveways, overlays, and light commercial parking pads across Texas because its smaller aggregate gives a smoother finished surface than coarser binder mixes."
  },
  {
    question: "How much does hauling add to asphalt prices per ton in Texas?",
    answer:
      "Colorado County's 2026–2027 bid sheet lists bulk freight around $0.26–$0.30 per ton per mile, and delivered hot-mix bids ran roughly $18–$30/ton above plant pickup prices. In Grayson County's 2026-03 tabulation, hauling from <20–28 miles vs. 25–52 miles moved Hot Mix/Hot Lay delivered bids from $91–$92/ton up to $109.75–$114.75/ton."
  },
  {
    question: "Are the Texas county and TxDOT numbers live retail offers for my city?",
    answer:
      "No. County bid tabulations and TxDOT's rolling 24-month Bid Item Averages are public bulk benchmarks checked on November 28, 2026. Enter a current quote from two nearby Texas paving plants or contractors in the calculator above for project-accurate pricing."
  }
] as const;

export default function TexasAsphaltPricesPage() {
  return (
    <>
      <StructuredData
        data={[
          breadcrumbSchema(breadcrumbs),
          webAppSchema({
            name: "Texas Asphalt Cost & Tonnage Calculator (2026)",
            description: pageDescription,
            url: `${siteConfig.url}${path}`
          }),
          articleSchema({
            name: "Texas Asphalt Price Per Ton (2026): Planning Range & County Bids",
            description: pageDescription,
            path
          }),
          webPageSchema({
            name: "Texas Asphalt Price Per Ton (2026): Planning Range & County Bids",
            description: pageDescription,
            path
          }),
          faqSchema(faqs)
        ]}
      />

      <section className="px-4 pb-12 pt-6 sm:pt-8 lg:pt-10">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="max-w-3xl space-y-4">
            <Breadcrumbs items={breadcrumbs} />
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/80 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-950">
              <MapPinned className="h-3.5 w-3.5" />
              2026 Texas Asphalt Cost &amp; Bid Benchmark Guide
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
              Texas Asphalt Price Per Ton (2026) &amp; Driveway Cost Guide
            </h1>
            <p className="text-lg leading-8 text-zinc-600">
              Plan 2026 Texas hot-mix asphalt costs using our South Central planning band (
              {formatCurrency(txPricing.asphaltMaterialLow)}–{formatCurrency(txPricing.asphaltMaterialHigh)}/ton material,{" "}
              {formatCurrency(txPricing.asphaltInstalledLow)}–{formatCurrency(txPricing.asphaltInstalledHigh)}/ton
              installed), verified 2026 Grayson County and Colorado County bid tabulations, and a pre-configured Texas
              calculator.
            </p>
          </div>

          <ContentCredentials path={path} />

          <DirectAnswer question="How much does asphalt cost per ton in Texas in 2026?">
            <p>
              Our 2026 South Central planning band for Texas sets residential budgeting at{" "}
              <strong className="font-semibold text-zinc-950">
                {formatCurrency(txPricing.asphaltMaterialLow)}–{formatCurrency(txPricing.asphaltMaterialHigh)} per ton
              </strong>{" "}
              for asphalt material only and{" "}
              <strong className="font-semibold text-zinc-950">
                {formatCurrency(txPricing.asphaltInstalledLow)}–{formatCurrency(txPricing.asphaltInstalledHigh)} per ton
              </strong>{" "}
              for installed paving on a prepared base. By comparison, verified 2026 public Texas county bid tabulations
              show bulk government pricing at{" "}
              <strong className="font-semibold text-zinc-950">$65–$98/ton picked up at the plant</strong> (Colorado
              County 2026–2027) and{" "}
              <strong className="font-semibold text-zinc-950">$91–$122.95/ton delivered</strong> across North and
              Southeast Texas precincts (Grayson County and Colorado County). Use the Texas estimator below for tonnage,
              then replace the default band with two local plant or paving bids.
            </p>
          </DirectAnswer>

          <StickySectionNav sections={quickNavSections} className="mt-2" />

          <section id="tx-summary" className="scroll-mt-44 space-y-4">
            <div className="max-w-3xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-800">
                South Central Editorial Band vs. 2026 Public Contracts
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
                Texas 2026 per-ton asphalt summary
              </h2>
              <p className="text-sm leading-7 text-zinc-600">
                Always separate FOB plant pickup, delivered dump-truck material, and full turnkey installation when
                reviewing Texas paving numbers.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <Card className="h-full border-amber-200/80 bg-amber-50/40">
                <CardContent className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-800">TX Planning Band · Material</p>
                  <p className="text-2xl font-semibold text-zinc-950">
                    {formatCurrency(txPricing.asphaltMaterialLow)} – {formatCurrency(txPricing.asphaltMaterialHigh)} / ton
                  </p>
                  <p className="text-sm leading-6 text-zinc-600">
                    2026 South Central material baseline before haul distance, small-load fees, or installation labor.
                  </p>
                </CardContent>
              </Card>
              <Card className="h-full border-amber-200/80 bg-amber-50/40">
                <CardContent className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-800">TX Planning Band · Installed</p>
                  <p className="text-2xl font-semibold text-zinc-950">
                    {formatCurrency(txPricing.asphaltInstalledLow)} – {formatCurrency(txPricing.asphaltInstalledHigh)} / ton
                  </p>
                  <p className="text-sm leading-6 text-zinc-600">
                    Typical residential paved layer on a prepared base; excludes tear-out, deep flex base, or drainage.
                  </p>
                </CardContent>
              </Card>
              <Card className="relative h-full overflow-hidden border-zinc-950 bg-zinc-950 text-white shadow-soft">
                <div className="absolute inset-x-0 top-0 h-1 bg-amber-500" />
                <CardContent className="space-y-2 pt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-300">2026 TX County Bid Tabs</p>
                  <p className="text-2xl font-semibold text-white">$65 – $122.95 / ton</p>
                  <p className="text-sm leading-6 text-zinc-300">
                    Bulk county hot-mix contracts: $65–$98 FOB plant (Colorado Co.) and $91–$122.95 delivered (Grayson &amp; Colorado Co.).
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          <section id="tx-calculator" className="scroll-mt-44 space-y-4">
            <div className="max-w-3xl space-y-2">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-amber-700">
                <Calculator className="h-4 w-4" />
                Texas asphalt calculator
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
                Estimate Texas asphalt tonnage and project budget
              </h2>
              <p className="text-sm leading-7 text-zinc-600">
                Pre-set to our South Central (Texas &amp; Oklahoma) planning band at 145 lb/ft³. Enter your exact
                driveway size or type a local plant&apos;s custom $/ton quote to calculate material cost.
              </p>
            </div>
            <AsphaltCalculator
              mode="asphalt"
              defaultValues={{ areaSqFt: 800, thicknessInches: 3, wastePercent: 7, region: "southCentral" }}
            />
          </section>

          <section id="tx-public-bids" className="scroll-mt-44 space-y-5">
            <div className="max-w-3xl space-y-2">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-amber-700">
                <FileText className="h-4 w-4" />
                Verified 2026 Texas public data
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
                2026 Texas county asphalt bid tabulations &amp; TxDOT reference
              </h2>
              <p className="text-sm leading-7 text-zinc-600">
                Checked November 28, 2026. Public county and DOT bid tabulations reflect bulk government contract terms—not
                guaranteed residential retail offers at your address.
              </p>
            </div>

            <p className="text-xs text-zinc-500 sm:hidden">Swipe the table left or right to see every column.</p>
            <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-zinc-50 text-xs uppercase tracking-[0.14em] text-zinc-500">
                  <tr>
                    <th className="px-4 py-3 font-medium">Texas Public Source</th>
                    <th className="px-4 py-3 font-medium">Mix Type</th>
                    <th className="px-4 py-3 font-medium">Plant Pickup (FOB)</th>
                    <th className="px-4 py-3 font-medium">County Delivered</th>
                    <th className="px-4 py-3 font-medium">Haul &amp; Bid Terms</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 text-zinc-700">
                  {publicBidRows.map((row) => (
                    <tr key={`${row.source}-${row.mix}`}>
                      <td className="px-4 py-3 font-medium text-zinc-950">{row.source}</td>
                      <td className="px-4 py-3">{row.mix}</td>
                      <td className="px-4 py-3">{row.pickup}</td>
                      <td className="px-4 py-3 font-medium text-zinc-950">{row.delivered}</td>
                      <td className="px-4 py-3 text-zinc-600">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <Card className="h-full border-zinc-200">
                <CardContent className="flex h-full flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-800">Southeast Texas</p>
                    <h3 className="font-semibold text-zinc-950">Colorado County 2026–2027 Bid Tab</h3>
                    <p className="text-sm leading-6 text-zinc-600">
                      Opened March 12, 2026 for April 1, 2026 – March 31, 2027: Type D hot mix $65–$90/ton FOB plant and
                      $93–$98/ton delivered; freight bids $0.26–$0.30/ton/mile.
                    </p>
                  </div>
                  <a
                    href={coloradoPdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block text-sm font-medium text-amber-800 underline underline-offset-4 hover:text-amber-900"
                  >
                    View Colorado County 2026 PDF
                  </a>
                </CardContent>
              </Card>

              <Card className="h-full border-zinc-200">
                <CardContent className="flex h-full flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-800">North Texas</p>
                    <h3 className="font-semibold text-zinc-950">Grayson County 2026-03 Bid Tab</h3>
                    <p className="text-sm leading-6 text-zinc-600">
                      Hot Mix/Hot Lay ran $81–$96.75/ton picked up and $91–$114.75/ton delivered across all five county
                      precinct sites (RK Hall &lt;20–28 mi, Austin Asphalt 30–48 mi, Reynolds 25–52 mi).
                    </p>
                  </div>
                  <a
                    href={graysonPdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block text-sm font-medium text-amber-800 underline underline-offset-4 hover:text-amber-900"
                  >
                    View Grayson County 2026 PDF
                  </a>
                </CardContent>
              </Card>

              <Card className="h-full border-zinc-200">
                <CardContent className="flex h-full flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-800">Statewide Highway Reference</p>
                    <h3 className="font-semibold text-zinc-950">TxDOT Bid Items &amp; Index</h3>
                    <p className="text-sm leading-6 text-zinc-600">
                      TxDOT publishes rolling 24-month Bid Item Averages across districts for dense-graded hot-mix items
                      (such as Item 340/341 Type D) as macro highway pricing context.
                    </p>
                  </div>
                  <a
                    href={txdotUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block text-sm font-medium text-amber-800 underline underline-offset-4 hover:text-amber-900"
                  >
                    Open TxDOT Bid Items &amp; Index
                  </a>
                </CardContent>
              </Card>
            </div>
          </section>

          <section id="tx-driveway-budgets" className="scroll-mt-44 space-y-4">
            <div className="max-w-3xl space-y-2">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
                2026 Texas asphalt driveway budgets (3&quot; compacted, 7% waste)
              </h2>
              <p className="text-sm leading-7 text-zinc-600">
                Modeled with our South Central planning band ({formatCurrency(txPricing.asphaltMaterialLow)}–
                {formatCurrency(txPricing.asphaltMaterialHigh)}/ton material,{" "}
                {formatCurrency(txPricing.asphaltInstalledLow)}–{formatCurrency(txPricing.asphaltInstalledHigh)}/ton
                installed) at 145 lb/ft³ before tear-out, crushed limestone flex base, or culvert work.
              </p>
            </div>
            <p className="text-xs text-zinc-500 sm:hidden">Swipe the table left or right to see every column.</p>
            <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead className="bg-zinc-50 text-xs uppercase tracking-[0.14em] text-zinc-500">
                  <tr>
                    <th className="px-4 py-3 font-medium">Texas Project Size</th>
                    <th className="px-4 py-3 font-medium">Est. Asphalt (incl. 7% waste)</th>
                    <th className="px-4 py-3 font-medium">Material Only (South Central)</th>
                    <th className="px-4 py-3 font-medium">Installed Surface Range</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 text-zinc-700">
                  {txDrivewaySizes.map((row) => {
                    const est = computeAsphaltEstimate({
                      areaSqFt: row.areaSqFt,
                      thicknessInches: 3,
                      wastePercent: 7,
                      region: "southCentral"
                    });
                    return (
                      <tr key={row.label}>
                        <td className="px-4 py-3 font-medium text-zinc-950">{row.label}</td>
                        <td className="px-4 py-3">{formatDecimal(est.tons, 1)} tons</td>
                        <td className="px-4 py-3">
                          {formatCurrency(est.materialLow)} – {formatCurrency(est.materialHigh)}
                        </td>
                        <td className="px-4 py-3 font-medium text-zinc-950">
                          {formatCurrency(est.installedLow)} – {formatCurrency(est.installedHigh)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="text-xs leading-6 text-zinc-500">
              Editorial planning budgets only—not live contractor quotes. Check{" "}
              <Link href="/asphalt-driveway-cost-by-state" className="font-medium text-amber-800 underline underline-offset-4">
                all U.S. regional driveway budgets
              </Link>{" "}
              or our{" "}
              <Link href="/methodology" className="font-medium text-amber-800 underline underline-offset-4">
                data &amp; methodology
              </Link>
              .
            </p>
          </section>

          <section id="tx-cost-factors" className="scroll-mt-44 space-y-5">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-amber-700">
                <Truck className="h-4 w-4" />
                Local pricing factors
              </div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950">
                What moves asphalt prices per ton across Texas
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {txCostDrivers.map((item) => (
                <Card key={item.title} className="border-zinc-200">
                  <CardContent className="space-y-2">
                    <p className="text-base font-medium text-zinc-950">{item.title}</p>
                    <p className="text-sm leading-6 text-zinc-600">{item.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section id="tx-quote-template" className="scroll-mt-44 space-y-5">
            <div className="max-w-3xl space-y-2">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
                Copyable Texas asphalt quote request &amp; checklist
              </h2>
              <p className="text-sm leading-7 text-zinc-600">
                Send identical dimensions and spec questions to two or three Texas asphalt plants or contractors so you
                can compare written bids apples-to-apples.
              </p>
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <Card className="h-full border-zinc-200 bg-zinc-50">
                <CardContent className="space-y-3">
                  <h3 className="font-semibold text-zinc-950">Texas asphalt quote template</h3>
                  <div className="select-text break-words whitespace-pre-line rounded-lg border border-zinc-200 bg-white p-4 text-sm leading-7 text-zinc-700">{`Hello, I would like a quote for a Texas asphalt project in [city / county / ZIP].

Project: [driveway, parking pad, or ranch lane]
Area: [square feet or length × width]
Compacted asphalt thickness: [e.g., 3 in TxDOT Type D surface mix]
Estimated quantity: [tons from Texas calculator above]
Existing surface & base prep: [caliche/limestone base / clay / old asphalt]
Requested scope: [plant pickup FOB / delivered material / full turnkey paving]

Please itemize the mix grade and material $/ton, minimum tonnage or small-load fee, haul surcharge, tax, and (if installed) crushed limestone base prep, drainage, and cleanup.`}</div>
                  <a href="#tx-calculator" className="inline-flex items-center gap-2 text-sm font-medium text-amber-700 hover:text-amber-800">
                    Calculate your Texas tons first <ArrowRight className="h-4 w-4" />
                  </a>
                </CardContent>
              </Card>
              <Card className="h-full border-zinc-200">
                <CardContent className="space-y-3">
                  <h3 className="font-semibold text-zinc-950">5 checks before signing a Texas paving bid</h3>
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-zinc-600">
                    {txContractorChecks.map((question) => (
                      <li key={question}>{question}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </section>

          <section id="related-tools" className="scroll-mt-44 space-y-5">
            <div className="max-w-3xl">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
                Related calculators &amp; cost guides
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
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
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Texas asphalt pricing FAQ</h2>
            <FaqAccordion items={faqs} defaultOpenIndex={0} />
          </section>

          <Link href="/asphalt-prices-by-state" className="inline-flex items-center gap-2 text-sm font-medium text-amber-700">
            Back to all U.S. asphalt prices by state
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
