import mockMetals from "@/data/mockMetals.json";
import { siteConfig } from "@/config/site";
import { runtimeConfig } from "@/lib/config";

const DEFAULT_RETAIL_MULTIPLIER = 1.174;
const REVALIDATE_SECONDS = 12 * 60 * 60;

const STATE_RATES_CONFIG = [
  { state: "Andhra Pradesh", g24: 0, g22: 0, silver: 0, featured: true },
  { state: "Telangana", g24: 15, g22: 12, silver: 2, featured: true },
  { state: "Karnataka", g24: 12, g22: 10, silver: -1, featured: true },
  { state: "Tamil Nadu", g24: 25, g22: 22, silver: 3, featured: true },
  { state: "Maharashtra", g24: -5, g22: -4, silver: -2, featured: true },
  { state: "Delhi", g24: 18, g22: 15, silver: 1, featured: true },
  { state: "Gujarat", g24: 5, g22: 4, silver: 0, featured: true },
  { state: "Kerala", g24: 20, g22: 18, silver: 2, featured: true },
  { state: "West Bengal", g24: 10, g22: 8, silver: 1, featured: true },
  { state: "Uttar Pradesh", g24: 14, g22: 11, silver: 1, featured: true },
  { state: "Rajasthan", g24: 8, g22: 6, silver: 0, featured: true },
  { state: "Arunachal Pradesh", g24: 22, g22: 19, silver: 2, featured: false },
  { state: "Assam", g24: 20, g22: 17, silver: 2, featured: false },
  { state: "Bihar", g24: 16, g22: 13, silver: 1, featured: false },
  { state: "Chhattisgarh", g24: 10, g22: 8, silver: 0, featured: false },
  { state: "Goa", g24: 0, g22: 0, silver: -1, featured: false },
  { state: "Haryana", g24: 15, g22: 12, silver: 1, featured: false },
  { state: "Himachal Pradesh", g24: 18, g22: 15, silver: 1, featured: false },
  { state: "Jharkhand", g24: 14, g22: 11, silver: 1, featured: false },
  { state: "Madhya Pradesh", g24: 10, g22: 8, silver: 0, featured: false },
  { state: "Manipur", g24: 22, g22: 19, silver: 2, featured: false },
  { state: "Meghalaya", g24: 22, g22: 19, silver: 2, featured: false },
  { state: "Mizoram", g24: 24, g22: 20, silver: 2, featured: false },
  { state: "Nagaland", g24: 24, g22: 20, silver: 2, featured: false },
  { state: "Odisha", g24: 12, g22: 10, silver: 1, featured: false },
  { state: "Punjab", g24: 16, g22: 13, silver: 1, featured: false },
  { state: "Sikkim", g24: 20, g22: 17, silver: 2, featured: false },
  { state: "Tripura", g24: 22, g22: 19, silver: 2, featured: false },
  { state: "Uttarakhand", g24: 16, g22: 13, silver: 1, featured: false },
];

export function getStates() {
  return STATE_RATES_CONFIG.map((item) => item.state);
}

export function getSupportedLocations() {
  return STATE_RATES_CONFIG.map(({ state }) => ({ state }));
}

export async function getMetalTrend() {
  return [];
}

function buildGoldApiUrls(baseUrl) {
  const trimmed = (baseUrl || "https://www.goldapi.io/api/XAU/INR").replace(/\/+$/, "");

  if (/\/price\/XAU\/INR$/i.test(trimmed)) {
    const normalized = trimmed.replace(/\/price\/XAU\/INR$/i, "/XAU/INR");
    return {
      goldUrl: normalized,
      silverUrl: normalized.replace(/\/XAU\/INR$/i, "/XAG/INR"),
    };
  }

  if (/\/XAU\/INR$/i.test(trimmed)) {
    return {
      goldUrl: trimmed,
      silverUrl: trimmed.replace(/\/XAU\/INR$/i, "/XAG/INR"),
    };
  }

  return {
    goldUrl: `${trimmed}/XAU/INR`,
    silverUrl: `${trimmed}/XAG/INR`,
  };
}

async function fetchGoldApiSymbol(url, apiKey) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      next: { revalidate: REVALIDATE_SECONDS },
      headers: {
        "x-access-token": apiKey,
        "Content-Type": "application/json",
      },
    });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timeoutId);
  }
}

async function fetchLiveBaseRates() {
  const { metalsApiBaseUrl, metalsApiKey } = runtimeConfig;
  if (!metalsApiKey) return null;

  const { goldUrl, silverUrl } = buildGoldApiUrls(metalsApiBaseUrl);
  const [goldData, silverData] = await Promise.all([
    fetchGoldApiSymbol(goldUrl, metalsApiKey),
    fetchGoldApiSymbol(silverUrl, metalsApiKey),
  ]);

  if (!goldData || typeof goldData.price_gram_24k !== "number") {
    return null;
  }

  const rawMultiplier = Number(process.env.INDIA_RETAIL_MULTIPLIER);
  const multiplier =
    Number.isFinite(rawMultiplier) && rawMultiplier > 0
      ? rawMultiplier
      : DEFAULT_RETAIL_MULTIPLIER;

  const base24k = Math.round(goldData.price_gram_24k * multiplier);
  const base22k = Math.round(
    (typeof goldData.price_gram_22k === "number"
      ? goldData.price_gram_22k
      : goldData.price_gram_24k * 0.916) * multiplier
  );

  const goldChangeGram =
    typeof goldData.ch === "number"
      ? Math.round((goldData.ch / 31.1035) * multiplier)
      : 0;

  const baseSilver =
    silverData && typeof silverData.price_gram_24k === "number"
      ? Math.round(silverData.price_gram_24k * multiplier)
      : mockMetals.locations[0].silver;

  const silverChangeGram =
    silverData && typeof silverData.ch === "number"
      ? Math.round((silverData.ch / 31.1035) * multiplier)
      : 0;

  const updatedAt = goldData.timestamp
    ? new Date(goldData.timestamp * 1000).toISOString()
    : mockMetals.updatedAt;

  return {
    base24k,
    base22k,
    goldChangeGram,
    baseSilver,
    silverChangeGram,
    updatedAt,
    isMock: false,
  };
}

export async function getAllMetalRates() {
  const live = await fetchLiveBaseRates();
  const fallback = mockMetals.locations[0];

  const base24k = live ? live.base24k : fallback.gold24k;
  const base22k = live ? live.base22k : fallback.gold22k;
  const goldChangeGram = live ? live.goldChangeGram : fallback.gold24kChange;
  const baseSilver = live ? live.baseSilver : fallback.silver;
  const silverChangeGram = live ? live.silverChangeGram : fallback.silverChange;
  const updatedAt = live ? live.updatedAt : mockMetals.updatedAt;
  const isMock = !live;

  return STATE_RATES_CONFIG.map((item) => ({
    currency: "INR",
    unit: "1g",
    updatedAt,
    isMock,
    state: item.state,
    featured: item.featured,
    gold24k: base24k + item.g24,
    gold24kChange: goldChangeGram,
    gold22k: base22k + item.g22,
    gold22kChange: Math.round(goldChangeGram * 0.916),
    silver: baseSilver + item.silver,
    silverChange: silverChangeGram,
  }));
}

export async function getTopStateMetalRates() {
  const all = await getAllMetalRates();
  return all.filter((item) => item.featured);
}

export async function getMetalRates(state) {
  const targetState = state || siteConfig.defaultMetalLocation.state;
  const all = await getAllMetalRates();

  return (
    all.find((item) => item.state === targetState) ||
    all.find((item) => item.state === siteConfig.defaultMetalLocation.state) ||
    all[0]
  );
}
