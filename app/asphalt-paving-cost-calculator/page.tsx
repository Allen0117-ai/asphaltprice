import { CalculatorLandingPage, type CalculatorLandingPageConfig } from "@/components/content/calculator-landing-page";
import { buildMetadata } from "@/lib/seo";

const pageDescription =
  "Calculate 2026 asphalt paving cost for parking pads, private lanes, aprons, and small commercial lots with 3\"–4\" compacted depth, tonnage, and quote checks.";

export const metadata = buildMetadata({
  title: "Asphalt Paving Cost Calculator (2026): Pads, Lanes & Lots",
  description: pageDescription,
  path: "/asphalt-paving-cost-calculator"
});

const config: CalculatorLandingPageConfig = {
  title: "Asphalt Paving Cost Calculator",
  eyebrow: "2026 Parking Pads, Lanes & Small-Lot Estimator",
  description:
    "Plan 2026 paving budgets for heavy-use parking pads, shared lanes, commercial aprons, and small lots—with 3\"–4\" compacted depth defaults, tonnage math, and base-prep quote checks.",
  directAnswerQuestion: "How much does asphalt paving cost for a pad, lane, or small lot in 2026?",
  directAnswer:
    "For heavier-use pads, shared lanes, and small lots built at 3.5 to 4 inches compacted, 2026 U.S. national surface planning bands run roughly $3.15–$5.70 per sq ft installed ($140–$220/ton installed baseline, 145 lb/ft³ + 8% waste). For example, a 1,200 sq ft parking pad at 3.5 inches requires about 27.4 tons (~$3,840–$6,030 installed surface range) before deep aggregate base, curbing, drainage, or striping. Confirm vehicle weight, subgrade strength, and mobilization fees with local paving contractors.",
  path: "/asphalt-paving-cost-calculator",
  schemaName: "Asphalt Paving Cost Calculator",
  calculatorMode: "asphalt",
  calculatorDefaults: { areaSqFt: 1200, thicknessInches: 3.5, wastePercent: 8, region: "national" },
  breadcrumbs: [
    { href: "/", title: "Home", text: "Home" },
    { href: "/asphalt-paving-cost-calculator", title: "Asphalt Paving Cost Calculator", text: "Asphalt Paving Cost Calculator" }
  ],
  highlights: [
    {
      title: "More than driveways",
      text: "Useful for small lots, parking pads, lanes, resurfacing, and basic paving budgets."
    },
    {
      title: "Tonnage first",
      text: "The result starts with asphalt quantity, then turns that into material and installed ranges."
    },
    {
      title: "Scope matters",
      text: "New paving, overlay, and replacement do not cost the same."
    }
  ],
  sections: [
    {
      title: "When to use this paving calculator",
      text:
        "Parking pads, private lanes, and small paved areas use the same quantity math as driveways, but access and preparation can change the installed price.",
      items: [
        {
          title: "Driveways",
          text: "Estimate both material quantity and an installed price range for residential paving."
        },
        {
          title: "Parking pads",
          text: "Small parking areas may be affected by minimum job charges."
        },
        {
          title: "Small lots",
          text: "Base preparation and drainage become more important as paved area grows."
        }
      ]
    },
    {
      title: "Paving cost factors",
      text:
        "Asphalt paving cost is shaped by more than material. Base depth, drainage, compaction, access, striping, removal, and local crew demand can all change the quote.",
      items: [
        {
          title: "Base depth",
          text: "A parking area may need stronger base than a light residential driveway."
        },
        {
          title: "Compaction",
          text: "The final thickness should be compacted thickness, not just loose asphalt depth."
        },
        {
          title: "Job setup",
          text: "Small jobs can carry setup and minimum charges even when the tonnage is low."
        }
      ]
    }
  ],
  exampleRows: [
    { label: "RV / equipment pad (600 sq ft @ 3.5\")", scope: "~13.7 tons (8% waste)", estimate: "National installed surface band: ~$1,920–$3,020; verify heavy-load base stone." },
    { label: "Shared lane / apron (1,200 sq ft @ 3.5\")", scope: "~27.4 tons (8% waste)", estimate: "National installed surface band: ~$3,840–$6,030; check haul distance and drainage." },
    { label: "Small commercial pad (3,000 sq ft @ 4\")", scope: "~78.3 tons (8% waste)", estimate: "National installed surface band: ~$10,960–$17,230; add curbing and striping separately." }
  ],
  quoteChecks: [
    "Ask whether the bid includes grading, compaction, and base preparation.",
    "Ask whether striping, curbs, drainage, permits, or cleanup are included.",
    "Compare material tons and installed price per square foot.",
    "For parking areas, confirm expected vehicle load and compacted thickness."
  ],
  relatedPages: [
    {
      href: "/asphalt-road-cost-calculator",
      title: "Private asphalt road cost",
      text: "Plan a private road or access lane with road-specific scope checks."
    },
    {
      href: "/parking-lot-paving-cost-calculator",
      title: "Parking lot paving cost",
      text: "Use this for parking-lot-specific quote checks."
    },
    {
      href: "/asphalt-cost-calculator",
      title: "Asphalt cost calculator",
      text: "Use the broader cost calculator."
    },
    {
      href: "/hot-mix-asphalt-cost-per-ton",
      title: "Hot mix per ton",
      text: "Understand material unit pricing."
    },
    {
      href: "/asphalt-prices-by-state",
      title: "State pricing",
      text: "Compare broad U.S. regional bands."
    }
  ],
  faqs: [
    {
      question: "How do I estimate asphalt paving cost?",
      answer: "Start with area, thickness, and waste to estimate tons. Then compare material price and installed paving ranges."
    },
    {
      question: "Is paving cost different from driveway cost?",
      answer: "The math is similar, but parking pads and small lots may need different base prep, drainage, access, or compaction."
    },
    {
      question: "Does this work for parking lots?",
      answer: "Yes for early planning. For full parking lots, ask a contractor to confirm base design, drainage, striping, and traffic load."
    },
    {
      question: "Should I use price per ton or square foot?",
      answer: "Use both. Per ton checks material quantity, while square foot pricing helps compare installed bids."
    }
  ]
};

export default function AsphaltPavingCostCalculatorPage() {
  return <CalculatorLandingPage config={config} />;
}
