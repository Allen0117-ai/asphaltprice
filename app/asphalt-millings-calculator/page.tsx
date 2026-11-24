import { AsphaltMillingsCalculator } from "@/components/calculator/asphalt-millings-calculator";
import { CalculatorLandingPage, type CalculatorLandingPageConfig } from "@/components/content/calculator-landing-page";
import { buildMetadata } from "@/lib/seo";

const pageDescription =
  "Free asphalt millings (RAP) calculator: convert driveway length, width, and compacted depth (3\"–6\") into tons, cubic yards, coverage, and local material cost.";

export const metadata = buildMetadata({
  title: "Asphalt Millings Calculator (2026): Tons, Yards & Coverage",
  description: pageDescription,
  path: "/asphalt-millings-calculator"
});

const config: CalculatorLandingPageConfig = {
  title: "Asphalt Millings Calculator",
  eyebrow: "2026 RAP, Milled & Crushed Asphalt Estimator",
  description:
    "Calculate how many tons and compacted cubic yards of asphalt millings (RAP) you need for a driveway, lane, or parking pad—with editable compacted density and local per-ton pricing.",
  directAnswerQuestion: "How much asphalt millings do I need?",
  directAnswer:
    "At a common 120 lb/ft³ compacted planning density, 1 ton of asphalt millings covers about 67 sq ft at 3 inches, 50 sq ft at 4 inches, or 33 sq ft at 6 inches before extra allowance. For example, a 100 × 12 ft driveway (1,200 sq ft) at 4 inches compacted takes about 24 tons before allowance, or ~26.4 tons with a 10% buffer (14.8 compacted cubic yards). Because recycled asphalt pavement (RAP) varies by gradation and moisture, confirm compacted density, loose truck volume, and scale-ticket weight with your supplier before ordering.",
  path: "/asphalt-millings-calculator",
  schemaName: "Asphalt Millings Calculator",
  calculatorMode: "asphalt",
  calculatorDefaults: {},
  breadcrumbs: [
    { href: "/", title: "Home", text: "Home" },
    { href: "/asphalt-millings-calculator", title: "Asphalt Millings Calculator", text: "Asphalt Millings Calculator" }
  ],
  highlights: [
    {
      title: "Tons and cubic yards",
      text: "Estimate order weight and finished compacted volume from the planned area and depth."
    },
    {
      title: "Local density input",
      text: "Use a supplier-provided compacted density; loose material needs a different conversion."
    },
    {
      title: "Material-only estimate",
      text: "Enter your local per-ton price to plan material cost without treating it as a delivered installed quote."
    }
  ],
  sections: [
    {
      title: "How to order asphalt millings",
      text:
        "Asphalt millings, crushed asphalt, and RAP are recycled materials, so order quantity should be checked with the actual supplier rather than a one-size-fits-all conversion.",
      items: [
        {
          title: "Measure finished area",
          text: "Use the length and width of the area you want covered, including pull-offs or turning areas when they will receive millings."
        },
        {
          title: "Choose compacted depth",
          text: "Enter the finished depth and compacted density. Add an extra material allowance only where appropriate; ask the supplier how it accounts for losses."
        },
        {
          title: "Confirm ticket weight",
          text: "Ask whether the supplier sells by ton or loose yard, and request a compacted density and delivery conversion for the actual material."
        }
      ]
    },
    {
      title: "Compacted volume versus delivered volume",
      text: "The calculator multiplies finished compacted volume by compacted density to estimate tons. The cubic yards shown are the finished layer, not the loose volume in a truck. Ask the supplier for its loose bulk density or delivered-load conversion. The extra allowance is applied to weight; do not add a separate compaction factor without checking whether it is already included.",
      items: [
        { title: "Finished volume", text: "Length × width × compacted depth ÷ 27 gives compacted cubic yards when all dimensions are in feet." },
        { title: "Delivery and price", text: "Ask for the material price per ton, loose volume or truck capacity, minimum order, delivery fee, tax, and whether spreading and rolling are included." }
      ]
    },
    {
      title: "What changes a millings estimate",
      text:
        "Millings are not identical to new hot-mix asphalt. Their density, compaction behavior, and suitability depend on the material source and the project conditions.",
      items: [
        {
          title: "Material condition",
          text: "Fine, wet, or mixed reclaimed asphalt can pack differently than cleaner, well-graded millings."
        },
        {
          title: "Base and drainage",
          text: "A firm base and controlled water are still important for a driveway, lane, or parking area built with recycled asphalt."
        },
        {
          title: "Delivery and placement",
          text: "Truck capacity, stockpile location, spreading equipment, and rolling can affect the quantity and installed outcome."
        }
      ]
    }
  ],
  exampleRows: [
    { label: "50 × 12 ft driveway (600 sq ft)", scope: "4 in compacted @ 120 lb/ft³ + 10% allowance", estimate: "~13.2 tons (7.4 compacted yd³); check partial-load delivery fees." },
    { label: "100 × 12 ft driveway (1,200 sq ft)", scope: "4 in compacted @ 120 lb/ft³ + 10% allowance", estimate: "~26.4 tons (14.8 compacted yd³); typical 1–2 tandem dump loads." },
    { label: "150 × 12 ft lane (1,800 sq ft)", scope: "4 in compacted @ 120 lb/ft³ + 10% allowance", estimate: "~39.6 tons (22.2 compacted yd³); confirm spreading and rolling." },
    { label: "200 × 12 ft farm drive (2,400 sq ft)", scope: "6 in compacted @ 120 lb/ft³ + 10% allowance", estimate: "~79.2 tons (44.4 compacted yd³); verify base drainage and truck turnouts." }
  ],
  quoteChecks: [
    "Confirm whether the supplier prices asphalt millings by ton, cubic yard, truckload, or delivered load.",
    "Ask for compacted density and a separate loose-volume conversion; a scale ticket alone is weight, not density.",
    "Compare delivered quantity, spreading, grading, and compaction as separate line items.",
    "Confirm the planned finished depth, base condition, drainage work, and access for delivery trucks."
  ],
  relatedPages: [
    {
      href: "/asphalt-millings-vs-gravel",
      title: "Asphalt millings vs. gravel",
      text: "Compare cost factors, binding, drainage, and upkeep before choosing."
    },
    {
      href: "/asphalt-prices-by-state",
      title: "Asphalt price per ton by state",
      text: "Compare hot-mix asphalt per-ton ranges and local quote tips."
    },
    {
      href: "/asphalt-price-per-yard",
      title: "Asphalt price per cubic yard",
      text: "Convert between cubic yards and short tons with editable density."
    },
    {
      href: "/asphalt-tonnage-calculator",
      title: "Asphalt tonnage calculator",
      text: "Estimate hot-mix asphalt tons at 145 lb/ft³ for paved surfaces."
    }
  ],
  faqs: [
    {
      question: "How do I calculate asphalt millings?",
      answer: "Multiply area by finished depth and compacted density to estimate weight, then add an allowance for losses. Finished compacted cubic yards are not loose truck volume; ask the supplier for the conversion."
    },
    {
      question: "Are asphalt millings and crushed asphalt the same?",
      answer: "The terms are often used for recycled asphalt material, but gradation and condition can vary by supplier. Ask what material is actually being delivered before using a density value."
    },
    {
      question: "What is RAP in an asphalt calculator?",
      answer: "RAP means reclaimed asphalt pavement. It is asphalt recovered from removed pavement and can be processed for reuse as millings or recycled asphalt material."
    },
    {
      question: "Should I order millings by tons or cubic yards?",
      answer: "Tons measure weight; cubic yards measure volume. Ask whether a yard is loose or compacted and get the matching conversion from the supplier."
    },
    {
      question: "Can this calculator design my millings driveway base?",
      answer: "No. It estimates material quantity. A suitable base depth, drainage plan, and compaction method depend on soil, traffic, climate, and site conditions."
    }
  ]
};

export default function AsphaltMillingsCalculatorPage() {
  return (
    <CalculatorLandingPage
      config={config}
      calculator={<AsphaltMillingsCalculator />}
      includeFaqSchema={true}
      showAsphaltFormula={false}
    />
  );
}
