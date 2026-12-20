"use client";

import { MapPin } from "lucide-react";
import { getDictionary } from "@/i18n";

export function LocationSelector({
  states,
  cities,
  selectedState,
  selectedCity,
  onStateChange,
  onCityChange,
}) {
  const dict = getDictionary();

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-slate-soft/45 bg-white p-4 shadow-sm sm:flex-row sm:items-end dark:border-steel/45 dark:bg-navy">
      <div className="flex items-center gap-2 text-sm font-semibold text-navy sm:pb-2 dark:text-mist">
        <MapPin className="h-4 w-4 text-steel dark:text-slate-soft" />
        <span>Location</span>
      </div>

      <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-xs font-medium text-steel dark:text-slate-soft">
          {dict.metals.stateLabel}
          <select
            value={selectedState}
            onChange={(e) => onStateChange(e.target.value)}
            className="rounded-lg border border-slate-soft/60 bg-mist-light px-3 py-2 text-sm text-navy outline-none focus:border-steel focus:ring-2 focus:ring-steel/20 dark:border-steel/60 dark:bg-navy-deep dark:text-mist"
          >
            {states.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-xs font-medium text-steel dark:text-slate-soft">
          {dict.metals.cityLabel}
          <select
            value={selectedCity}
            onChange={(e) => onCityChange(e.target.value)}
            className="rounded-lg border border-slate-soft/60 bg-mist-light px-3 py-2 text-sm text-navy outline-none focus:border-steel focus:ring-2 focus:ring-steel/20 dark:border-steel/60 dark:bg-navy-deep dark:text-mist"
          >
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}
