import { NextResponse } from "next/server";
import { getAllMetalRates, getMetalRates, getMetalTrend } from "@/lib/metals";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const state = searchParams.get("state") || undefined;
  const city = searchParams.get("city") || undefined;

  const [selected, allRates, history] = await Promise.all([
    getMetalRates(state, city),
    getAllMetalRates(),
    getMetalTrend(),
  ]);

  return NextResponse.json({
    source: selected.isMock ? "mock-fallback" : "live",
    updatedAt: selected.updatedAt,
    currency: selected.currency,
    unit: selected.unit,
    selected,
    locations: allRates,
    history,
  });
}
