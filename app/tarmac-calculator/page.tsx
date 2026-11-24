import { CalculatorLandingPage, type CalculatorLandingPageConfig } from "@/components/content/calculator-landing-page";
import { buildMetadata } from "@/lib/seo";

const pageDescription =
  "Free metric tarmac calculator: convert square metres and compacted millimetres (50–75 mm) into metric tonnes with waste allowance and custom per-tonne price.";

export const metadata = buildMetadata({
  title: "Tarmac Calculator (Metric): m² & mm Depth to Tonnes",
  description: pageDescription,
  path: "/tarmac-calculator"
});

const config: CalculatorLandingPageConfig = {
  title: "Tarmac Calculator (Metric m² to Tonnes)",
  eyebrow: "Metric Tarmac Quantity & Tonnage Tool",
  description:
    "Convert square metres (m²) and compacted millimetres (mm) directly into metric tonnes of tarmac or asphalt, with built-in waste allowance and an optional local price per tonne.",
  directAnswerQuestion: "How do I calculate tonnes of tarmac from square metres and millimetres?",
  directAnswer:
    "Multiply area in square metres by compacted depth in metres (mm ÷ 1,000) and a planning density near 2.32 tonnes/m³ (equivalent to 145 lb/ft³), then add 5%–10% waste. At 50 mm compacted depth, 1 metric tonne covers roughly 8.6 m² before waste; at 65 mm depth, 1 tonne covers roughly 6.6 m². For a 60 m² driveway at 65 mm with 7% waste, plan about 9.7 metric tonnes. Confirm the exact aggregate mix density with your local UK or metric supplier.",
  path: "/tarmac-calculator",
  schemaName: "Tarmac Calculator",
  calculatorMode: "asphalt",
  calculatorDefaults: { areaSqM: 60, thicknessMillimeters: 65, unitSystem: "metric", wastePercent: 7, region: "national" },
  breadcrumbs: [
    { href: "/", title: "Home", text: "Home" },
    { href: "/tarmac-calculator", title: "Tarmac Calculator", text: "Tarmac Calculator" }
  ],
  highlights: [
    {
      title: "Metric first",
      text: "Use square metres, millimetres, and tonnes when your local quote is metric."
    },
    {
      title: "UK wording",
      text: "In the UK, tarmac is a common name for this type of surfacing."
    },
    {
      title: "Local price ready",
      text: "Enter your local price per tonne for a better material estimate."
    }
  ],
  sections: [
    {
      title: "How to use a tarmac calculator",
      text:
        "Enter the paved area, compacted thickness, and waste allowance. If you have a supplier or contractor price per tonne, enter it as a custom material price.",
      items: [
        {
          title: "Square metres",
          text: "Measure the finished area and include parking pads, widening, or turnarounds."
        },
        {
          title: "Millimetres",
          text: "Use the compacted depth from the quote, not the loose material depth."
        },
        {
          title: "Tonnes",
          text: "The calculator converts quantity so you can compare with metric supplier quotes."
        }
      ]
    },
    {
      title: "Tarmac quote differences",
      text:
        "A tarmac quote can mean material, delivery, or a full installed job. Compare material prices per tonne, and compare installed work per square metre or as a complete job. Always check the unit and included work before comparing prices.",
      items: [
        {
          title: "Material only",
          text: "Useful for quantity planning, but it does not include labor or base work."
        },
        {
          title: "Installed job",
          text: "Usually includes crew, equipment, laying, rolling, and finishing."
        },
        {
          title: "Extra work",
          text: "Drainage, edging, old surface removal, and base repair can change the final quote."
        }
      ]
    }
  ],
  exampleRows: [
    { label: "Small 1-car drive (30 m² @ 50 mm)", scope: "~3.7 metric tonnes (incl. 7% waste)", estimate: "Ask your local supplier about part-load delivery charges." },
    { label: "Standard 2-car drive (60 m² @ 65 mm)", scope: "~9.7 metric tonnes (incl. 7% waste)", estimate: "Enter your local £/€ per-tonne quote above for material cost." },
    { label: "Large drive (100 m² @ 75 mm)", scope: "~18.6 metric tonnes (incl. 7% waste)", estimate: "Confirm binder + surface course layers and MOT Type 1 sub-base." }
  ],
  quoteChecks: [
    "Confirm whether the quote uses tonnes, square metres, or a full job total.",
    "Ask for compacted depth in millimetres.",
    "Check whether base repair, drainage, edging, and cleanup are included.",
    "Use local tarmac pricing instead of U.S. state price bands."
  ],
  relatedPages: [
    {
      href: "/tarmac-driveway-cost-calculator",
      title: "Tarmac driveway cost",
      text: "Estimate tarmac installation cost for a driveway."
    },
    {
      href: "/asphalt-tonnage-calculator",
      title: "Asphalt tonnage calculator",
      text: "Check tons and tonnes from area and thickness."
    },
    {
      href: "/asphalt-cost-calculator",
      title: "Asphalt cost calculator",
      text: "Use broader asphalt pricing inputs."
    },
    {
      href: "/how-much-asphalt-do-i-need",
      title: "How much asphalt",
      text: "Read the plain formula explanation."
    }
  ],
  faqs: [
    {
      question: "Is tarmac the same as asphalt?",
      answer: "Tarmac and asphalt are often used for similar driveway surfacing work. Use the wording in your local quote."
    },
    {
      question: "How do I calculate tonnes of tarmac?",
      answer: "Use area, compacted thickness, density, and waste allowance. The calculator does the conversion for you."
    },
    {
      question: "Should I use metric units?",
      answer: "Yes if your local contractor quotes in square metres, millimetres, and tonnes."
    },
    {
      question: "Can this give a final quote?",
      answer: "No. It is a planning estimate. A local contractor still needs to inspect base condition and access."
    }
  ]
};

export default function TarmacCalculatorPage() {
  return <CalculatorLandingPage config={config} />;
}
