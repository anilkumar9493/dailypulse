import { siteConfig } from "@/config/site";

export const runtimeConfig = {
  dataMode: process.env.NEXT_PUBLIC_DATA_MODE || "mock",
  defaultLang: process.env.NEXT_PUBLIC_DEFAULT_LANG || siteConfig.defaultLang,
  newsApiKey: process.env.NEWS_API_KEY || "",
  newsApiBaseUrl: process.env.NEWS_API_BASE_URL || "",
  metalsApiKey: process.env.METALS_API_KEY || "",
  metalsApiBaseUrl: process.env.METALS_API_BASE_URL || "",
};
