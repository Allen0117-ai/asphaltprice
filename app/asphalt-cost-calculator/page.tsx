import { CalculatorLandingPage, type CalculatorLandingPageConfig } from "@/components/content/calculator-landing-page";
import { buildMetadata } from "@/lib/seo";

const pageDescription =
  "Estimate 2026 asphalt project cost by scope—new install, overlay, or tear-out replacement—with tonnage, material ($90–$140/ton), and installed ranges.";

export const metadata = buildMetadata({
  title: "Asphalt Cost Calculator (2026): Material & Installed Scope",
  description: pageDescription,
  path: "/asphalt-cost-calculator"
});

const config: CalculatorLandingPageConfig = {
  title: "Asphalt Cost Calculator",
  eyebrow: "2026 Material & Installed Scope Estimator",
  description:
    "Compare material-only vs. installed asphalt budgets across three project scopes—new installation, resurfacing overlay, and full tear-out replacement—using 2026 regional ranges or your local plant rate.",
  directAnswerQuestion: "How do I estimate total asphalt job cost in 2026?",
  directAnswer:
    "Multiply your paved square footage and compacted thickness into tons (145 lb/ft³ planning density + 5%–10% waste), then apply either a local plant rate ($85–$155/ton planning range) or an installed paving rate ($130–$240/ton planning range). Scope changes the total substantially: resurfacing an intact base typically runs lower than new construction, while full tear-out and disposal adds significant crew and haul cost. Confirm base work, drainage, and minimum-load fees before comparing written bids.",
  path: "/asphalt-cost-calculator",
  schemaName: "Asphalt Cost Calculator",
  calculatorMode: "asphalt",
  calculatorDefaults: { areaSqFt: 800, thicknessInches: 3, wastePercent: 7, region: "national" },
  breadcrumbs: [
    { href: "/", title: "Home", text: "Home" },
    { href: "/asphalt-cost-calculator", title: "Asphalt Cost Calculator", text: "Asphalt Cost Calculator" }
  ],
  highlights: [
    {
      title: "Good for early budgets",
      text: "Use it before you ask for bids so every contractor is pricing the same size and thickness."
    },
    {
      title: "Local price ready",
      text: "Enter your own price per ton or tonne when you have a plant or supplier number."
    },
    {
      title: "Project scope included",
      text: "Switch between new installation, overlay, and replacement to match the work being quoted."
    }
  ],
  sections: [
    {
      title: "How asphalt cost is estimated",
      text:
        "A useful asphalt estimate starts with quantity, then adds local material price, labor, equipment, base work, and cleanup. The calculator separates material and installed ranges so the number is easier to compare.",
      items: [
        {
          title: "Material cost",
          text: "Material cost is based on tons or tonnes needed multiplied by a regional or custom unit price."
        },
        {
          title: "Installed cost",
          text: "Installed cost adds labor, paving equipment, compaction, edges, access, and basic overhead."
        },
        {
          title: "Project scope",
          text: "Overlay work is usually cheaper than full replacement, while tear-out and base repair push the price higher."
        }
      ]
    },
    {
      title: "What changes the final number",
      text:
        "Two projects with the same square footage can price very differently. The biggest changes usually come from thickness, base condition, haul distance, local demand, and whether the old surface must be removed.",
      items: [
        {
          title: "Thickness",
          text: "More compacted depth means more asphalt over the same area, so tonnage and cost rise quickly."
        },
        {
          title: "Base condition",
          text: "Soft spots, drainage problems, and weak gravel base can add prep work before paving starts."
        },
        {
          title: "Access and timing",
          text: "Tight driveways, small jobs, long haul distance, and busy paving seasons can all raise bids."
        }
      ]
    }
  ],
  exampleRows: [
    { label: "Overlay / resurface (800 sq ft @ 2\")", scope: "~10.3 tons (7% waste)", estimate: "National material: ~$930–$1,450; installed overlay planning band is typically ~25–30% below new paving." },
    { label: "New installation (800 sq ft @ 3\")", scope: "~15.5 tons (7% waste)", estimate: "National material: ~$1,400–$2,170; installed surface planning band: ~$2,170–$3,410." },
    { label: "Full replacement (800 sq ft @ 3\")", scope: "~15.5 tons + tear-out & disposal", estimate: "Expect ~25%+ above new surface paving once removal, haul-away, and spot base repairs are added." }
  ],
  quoteChecks: [
    "Ask whether the price is material-only, delivered, or fully installed.",
    "Confirm compacted thickness, base work, removal, drainage, edging, and cleanup.",
    "Use the same square footage and project type when comparing each bid.",
    "If the quote is per ton, confirm whether it uses tons or metric tonnes."
  ],
  relatedPages: [
    {
      href: "/asphalt-driveway-cost-calculator",
      title: "Driveway cost calculator",
      text: "Use a driveway-focused version with residential quote checks."
    },
    {
      href: "/asphalt-prices-by-state",
      title: "Asphalt prices by state",
      text: "Compare broad U.S. regional price bands."
    },
    {
      href: "/asphalt-tonnage-calculator",
      title: "Tonnage calculator",
      text: "Check material quantity before pricing the job."
    },
    {
      href: "/asphalt-cost-per-square-foot",
      title: "Cost per square foot",
      text: "Translate the estimate into a homeowner-friendly unit."
    }
  ],
  faqs: [
    {
      question: "How do I calculate asphalt cost?",
      answer: "Calculate tons or tonnes needed, multiply by material price, then add installed labor, prep, equipment, and cleanup."
    },
    {
      question: "Is asphalt cost per ton the same as installed cost?",
      answer: "No. Per-ton price usually means material. Installed cost includes the crew, equipment, prep, trucking, and project overhead."
    },
    {
      question: "Why does the calculator show a range?",
      answer: "A range is more honest because local labor, access, base condition, and removal work can change the final bid."
    },
    {
      question: "Can I use this outside the U.S.?",
      answer: "Yes. Use Metric and enter your local price per tonne when your market does not quote in U.S. tons."
    }
  ]
};

export default function AsphaltCostCalculatorPage() {
  return <CalculatorLandingPage config={config} />;
}
