export const siteConfig = {
  appName: "DailyPulse",
  tagline: "Daily news & Gold/Silver rates at a glance",
  defaultLang: "en",
  supportedLangs: ["en", "te"],
  defaultMetalLocation: {
    state: "Andhra Pradesh",
    city: "Kurnool",
  },
  categories: [
    { key: "india", href: "/india", labelKey: "nav.india" },
    { key: "politics", href: "/politics", labelKey: "nav.politics" },
    { key: "movies", href: "/movies", labelKey: "nav.movies" },
    { key: "tech", href: "/tech", labelKey: "nav.tech" },
  ],
  navLinks: [
    { href: "/", labelKey: "nav.home" },
    { href: "/movies", labelKey: "nav.movies" },
    { href: "/india", labelKey: "nav.india" },
    { href: "/politics", labelKey: "nav.politics" },
    { href: "/tech", labelKey: "nav.tech" },
    { href: "/gold-silver", labelKey: "nav.goldSilver" },
    { href: "/saved", labelKey: "nav.saved" },
  ],
};
