"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Clock, Info, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { MetalRateCard } from "@/components/metals/MetalRateCard";
import { ThemedSelect } from "@/components/metals/ThemedSelect";

function formatUpdated(isoString) {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

function formatNextUpdate(isoString, hours = 12) {
  try {
    const nextDate = new Date(new Date(isoString).getTime() + hours * 60 * 60 * 1000);
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(nextDate);
  } catch {
    return "";
  }
}

function StateQuerySync({ allRates, onSelect }) {
  const searchParams = useSearchParams();
  const stateParam = searchParams.get("state");

  useEffect(() => {
    if (!stateParam) return;
    const match = allRates.find(
      (item) => item.state.toLowerCase() === stateParam.toLowerCase()
    );
    if (match) {
      onSelect(match.state);
    }
  }, [stateParam, allRates, onSelect]);

  return null;
}

export function MetalsClient({ initialRates, allRates, states }) {
  const { dict } = useLanguage();
  const [selectedState, setSelectedState] = useState(initialRates.state);

  const activeRates =
    allRates.find((item) => item.state === selectedState) || initialRates;

  const handleQuerySelect = useCallback((nextState) => {
    setSelectedState(nextState);
  }, []);

  return (
    <div className="space-y-4">
      <Suspense fallback={null}>
        <StateQuerySync allRates={allRates} onSelect={handleQuerySelect} />
      </Suspense>

      <section className="rounded-2xl bg-navy px-5 py-3.5 text-mist shadow-sm sm:px-6 sm:py-4 dark:bg-navy-darkest dark:ring-1 dark:ring-steel/40">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-steel/40 px-2.5 py-0.5 text-[11px] font-medium text-mist">
              <MapPin className="h-3 w-3" />
              {activeRates.state}
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
              {dict.metals.pageTitle}
            </h1>
            <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-soft">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3 w-3" />
                {dict.metals.updatedLabel}: {formatUpdated(initialRates.updatedAt)}
              </span>
              <span className="text-steel">·</span>
              <span>Next update: {formatNextUpdate(initialRates.updatedAt, 12)}</span>
            </p>
          </div>

          <div className="w-full sm:w-64">
            <ThemedSelect
              label={dict.metals.stateLabel}
              value={selectedState}
              options={states}
              onChange={setSelectedState}
            />
          </div>
        </div>
      </section>

      <div className="flex items-center justify-end gap-1.5 px-1 text-[11px] text-steel dark:text-slate-soft">
        <Info className="h-3.5 w-3.5 shrink-0" />
        <p className="text-right">{dict.metals.disclaimer}</p>
      </div>

      <section className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <MetalRateCard
          title="24K Gold"
          purity="99.9% Pure Bullion"
          price={activeRates.gold24k}
          change={activeRates.gold24kChange}
          unitLabel={dict.metals.perGram}
          accent="gold24"
        />
        <MetalRateCard
          title="22K Gold"
          purity="91.6% Hallmark Jewellery"
          price={activeRates.gold22k}
          change={activeRates.gold22kChange}
          unitLabel={dict.metals.perGram}
          accent="gold22"
        />
        <MetalRateCard
          title="Silver"
          purity="99.9% Fine Silver"
          price={activeRates.silver}
          change={activeRates.silverChange}
          unitLabel={dict.metals.perGram}
          accent="silver"
        />
      </section>
    </div>
  );
}
