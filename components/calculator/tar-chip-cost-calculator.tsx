"use client";

import { useMemo, useState } from "react";

import { Calculator, ShieldCheck } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

function parseNonNegativeNumber(value: string) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

function ResultRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-white/10 py-2.5 last:border-0">
      <span className="text-sm text-zinc-300">{label}</span>
      <span className="text-sm font-medium text-white">{value}</span>
    </div>
  );
}

export function TarChipCostCalculator() {
  const [area, setArea] = useState("1000");
  const [quotedRate, setQuotedRate] = useState("");
  const [separatePrepCost, setSeparatePrepCost] = useState("0");

  const estimate = useMemo(() => {
    const areaSqFt = parseNonNegativeNumber(area);
    const pricePerSqFt = parseNonNegativeNumber(quotedRate);
    const prepCost = parseNonNegativeNumber(separatePrepCost);
    return {
      areaSqFt,
      pricePerSqFt,
      prepCost,
      surfaceCost: areaSqFt * pricePerSqFt,
      totalCost: areaSqFt * pricePerSqFt + prepCost,
      ready: areaSqFt > 0 && pricePerSqFt > 0
    };
  }, [area, quotedRate, separatePrepCost]);

  return (
    <section id="calculator" className="scroll-mt-24 grid gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)]">
      <Card className="relative overflow-hidden border-zinc-200 shadow-soft">
        <div className="absolute inset-x-0 top-0 h-1 bg-amber-500" />
        <CardContent className="space-y-5 pt-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700">
              <Calculator className="h-3.5 w-3.5" />
              Tar and chip quote inputs
            </div>
            <p className="mt-2.5 max-w-xl text-sm leading-6 text-zinc-500">
              Use a local written rate per square foot; this tool does not invent a default price.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="tar-chip-area">Driveway area (sq ft)</Label>
              <Input
                id="tar-chip-area"
                type="number"
                min="0"
                inputMode="decimal"
                value={area}
                onChange={(event) => setArea(event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tar-chip-rate">Quoted price per sq ft ($)</Label>
              <Input
                id="tar-chip-rate"
                type="number"
                min="0"
                step="0.01"
                inputMode="decimal"
                placeholder="Enter a local quote"
                value={quotedRate}
                onChange={(event) => setQuotedRate(event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tar-chip-prep">Separate prep cost ($)</Label>
              <Input
                id="tar-chip-prep"
                type="number"
                min="0"
                step="1"
                inputMode="decimal"
                value={separatePrepCost}
                onChange={(event) => setSeparatePrepCost(event.target.value)}
              />
            </div>
          </div>

          <p className="rounded-lg border border-zinc-200 bg-zinc-50 p-3 text-xs leading-5 text-zinc-600">
            Formula: driveway square footage × quoted $/sq ft + separate prep items. Published HomeGuide reference
            estimates are $2–$5/sq ft for new chip seal and $1–$3/sq ft for resurfacing.
          </p>
        </CardContent>
      </Card>

      <Card className="relative overflow-hidden border-zinc-950 bg-zinc-950 shadow-soft">
        <div className="absolute inset-x-0 top-0 h-1 bg-amber-500" />
        <CardContent className="space-y-4 pt-6" aria-live="polite">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Quote total</p>
              <h2 className="mt-2 text-xl font-semibold text-white sm:text-2xl">Tar and chip quote calculator</h2>
            </div>
            <Calculator className="h-5 w-5 text-amber-300" />
          </div>

          {estimate.ready ? (
            <>
              <div className="rounded-xl border border-amber-400/30 bg-amber-400/10 p-4">
                <p className="text-sm text-amber-100">Total with separate prep</p>
                <p className="mt-1 text-3xl font-semibold text-white">{currencyFormatter.format(estimate.totalCost)}</p>
                <p className="mt-1 text-sm text-zinc-300">
                  Surface quote {currencyFormatter.format(estimate.surfaceCost)} at ${estimate.pricePerSqFt.toFixed(2)}/sq ft
                </p>
              </div>

              <div>
                <ResultRow label="Driveway area" value={`${estimate.areaSqFt.toLocaleString("en-US")} sq ft`} />
                <ResultRow label="Surface quote" value={currencyFormatter.format(estimate.surfaceCost)} />
                <ResultRow label="Separate prep cost" value={currencyFormatter.format(estimate.prepCost)} />
              </div>
            </>
          ) : (
            <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-zinc-300">
              Enter the square-foot rate from a local contractor to calculate a transparent quote total.
            </div>
          )}

          <div className="flex gap-3 rounded-lg border border-white/10 bg-white/5 p-3 text-sm leading-6 text-zinc-300">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
            Confirm whether the rate includes binder, stone, number of coats, rolling, base repair, grading, drainage,
            mobilization, tax, and cleanup.
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
