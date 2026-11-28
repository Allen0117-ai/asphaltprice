import Link from "next/link";
import type { Route } from "next";
import type { ReactNode } from "react";

import { ArrowRight, Calculator, ClipboardCheck, MapPin } from "lucide-react";

import { AsphaltCalculator, type CalculatorMode } from "@/components/calculator/asphalt-calculator";
import { AsphaltFormulaFigure } from "@/components/content/asphalt-formula-figure";
import { ContentCredentials } from "@/components/content/content-credentials";
import { DirectAnswer } from "@/components/content/direct-answer";
import { FaqAccordion } from "@/components/content/faq-accordion";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { StructuredData } from "@/components/seo/structured-data";
import { Card, CardContent } from "@/components/ui/card";
import { breadcrumbSchema, faqSchema, webAppSchema, webPageSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import type { CalculatorInput, InputMode } from "@/lib/calculator/formulas";

type CalculatorDefaults = Partial<CalculatorInput> & {
  inputMode?: InputMode;
  projectScope?: "new-install" | "overlay" | "replacement";
};

type PageLink = {
  href: string;
  title: string;
  text: string;
};

type InfoCard = {
  title: string;
  text: string;
};

type DetailSection = {
  title: string;
  text: string;
  items: readonly InfoCard[];
};

type ExampleRow = {
  label: string;
  scope: string;
  estimate: string;
};

export type CalculatorLandingPageConfig = {
  title: string;
  eyebrow: string;
  description: string;
  directAnswerQuestion: string;
  directAnswer: string;
  path: string;
  schemaName: string;
  calculatorMode: CalculatorMode;
  calculatorDefaults: CalculatorDefaults;
  breadcrumbs: readonly PageLink[];
  highlights: readonly InfoCard[];
  sections: readonly DetailSection[];
  quoteChecks: readonly string[];
  exampleRows?: readonly ExampleRow[];
  relatedPages: readonly PageLink[];
  faqs: readonly { question: string; answer: string }[];
};

type CalculatorLandingPageProps = {
  config: CalculatorLandingPageConfig;
  calculator?: ReactNode;
  includeFaqSchema?: boolean;
  showAsphaltFormula?: boolean;
};

export function CalculatorLandingPage({
  config,
  calculator,
  includeFaqSchema = true,
  showAsphaltFormula = true
}: CalculatorLandingPageProps) {
  const schemas: Array<Record<string, unknown>> = [
    breadcrumbSchema(config.breadcrumbs.map((item) => ({ label: item.title, href: item.href }))),
    webAppSchema({
      name: config.schemaName,
      description: config.description,
      url: `${siteConfig.url}${config.path}`
    }),
    webPageSchema({ name: config.title, description: config.description, path: config.path })
  ];

  if (includeFaqSchema) {
    schemas.push(faqSchema(config.faqs));
  }

  return (
    <>
      <StructuredData data={schemas} />

      <section className="px-4 pb-12 pt-6 sm:pt-8 lg:pt-10">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="max-w-3xl space-y-4">
            <Breadcrumbs items={config.breadcrumbs.map((item) => ({ label: item.title, href: item.href }))} />
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/80 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-950">
              <Calculator className="h-3.5 w-3.5" />
              {config.eyebrow}
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">{config.title}</h1>
            <p className="text-lg leading-8 text-zinc-600">{config.description}</p>
          </div>

          <ContentCredentials path={config.path} />

          <DirectAnswer question={config.directAnswerQuestion}>
            <p>{config.directAnswer}</p>
          </DirectAnswer>

          {calculator ?? <AsphaltCalculator mode={config.calculatorMode} defaultValues={config.calculatorDefaults} />}

          {showAsphaltFormula ? <AsphaltFormulaFigure /> : null}

          <section className="grid gap-4 md:grid-cols-3">
            {config.highlights.map((item) => (
              <Card key={item.title} className="border-zinc-200 bg-zinc-50">
                <CardContent className="space-y-2">
                  <p className="text-base font-medium text-zinc-950">{item.title}</p>
                  <p className="text-sm leading-6 text-zinc-600">{item.text}</p>
                </CardContent>
              </Card>
            ))}
          </section>

          {config.sections.map((section) => (
            <section key={section.title} className="space-y-5">
              <div className="max-w-3xl">
                <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">{section.title}</h2>
                <p className="mt-3 text-sm leading-7 text-zinc-600">{section.text}</p>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {section.items.map((item) => (
                  <Card key={item.title} className="border-zinc-200">
                    <CardContent className="space-y-2">
                      <p className="text-base font-medium text-zinc-950">{item.title}</p>
                      <p className="text-sm leading-6 text-zinc-600">{item.text}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          ))}

          {config.exampleRows?.length ? (
            <section className="space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-amber-700">
                <MapPin className="h-4 w-4" />
                Example projects
              </div>
            <p className="text-xs text-zinc-500 sm:hidden">Swipe the table left or right to see every column.</p>
            <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
              <table className="w-full min-w-[640px] text-left text-sm">
                  <thead className="bg-zinc-50 text-xs uppercase tracking-[0.14em] text-zinc-500">
                    <tr>
                      <th className="px-4 py-3 font-medium">Project</th>
                      <th className="px-4 py-3 font-medium">Scope</th>
                      <th className="px-4 py-3 font-medium">What to check</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200">
                    {config.exampleRows.map((row) => (
                      <tr key={row.label}>
                        <td className="px-4 py-3 font-medium text-zinc-950">{row.label}</td>
                        <td className="px-4 py-3 text-zinc-600">{row.scope}</td>
                        <td className="px-4 py-3 text-zinc-600">{row.estimate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ) : null}

          <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.8fr)]">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-amber-700">
                <ClipboardCheck className="h-4 w-4" />
                Quote checklist
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">What to confirm before requesting quotes</h2>
              <ul className="list-disc space-y-2.5 pl-5 text-sm leading-6 text-zinc-600">
                {config.quoteChecks.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <Card className="h-full border-zinc-200">
              <CardContent className="space-y-3">
                <p className="text-base font-medium text-zinc-950">When you request quotes</p>
                <p className="text-sm leading-6 text-zinc-600">
                  Share the same dimensions, thickness, and scope with two or three local suppliers or paving contractors so their quotes are easier to compare.
                </p>
              </CardContent>
            </Card>
          </section>

          <section className="space-y-5">
            <div className="max-w-3xl">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Related asphalt tools</h2>
              <p className="mt-3 text-sm leading-7 text-zinc-600">
                Choose the tool that matches the next part of your project.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {config.relatedPages.map((item) => (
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
                        View tool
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
            <FaqAccordion items={config.faqs} defaultOpenIndex={0} />
          </section>
        </div>
      </section>
    </>
  );
}
