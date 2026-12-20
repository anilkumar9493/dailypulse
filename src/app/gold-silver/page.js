import { getAllMetalRates, getMetalRates, getStates } from "@/lib/metals";
import { MetalsClient } from "@/components/metals/MetalsClient";

export const metadata = {
  title: "Gold & Silver Rates — DailyPulse",
};

export default async function GoldSilverPage() {
  const [initialRates, allRates] = await Promise.all([
    getMetalRates(),
    getAllMetalRates(),
  ]);
  const states = getStates();

  return (
    <MetalsClient
      initialRates={initialRates}
      allRates={allRates}
      states={states}
    />
  );
}
