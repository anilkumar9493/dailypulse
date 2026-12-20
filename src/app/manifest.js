export default function manifest() {
  return {
    name: "DailyPulse",
    short_name: "DailyPulse",
    description: "Daily news & Gold/Silver rates at a glance",
    start_url: "/",
    display: "standalone",
    background_color: "#eef3f7",
    theme_color: "#27374d",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any maskable",
      },
    ],
  };
}
