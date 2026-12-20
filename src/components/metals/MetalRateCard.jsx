import { Coins, Minus, TrendingDown, TrendingUp } from "lucide-react";

const WEIGHT_ROWS = [
  {
    label: "8g",
    tag: "1 Pavan",
    grams: 8,
    badge: "bg-navy text-mist dark:bg-mist dark:text-navy",
    rowTint: "",
  },
  {
    label: "10g",
    tag: "Tola",
    grams: 10,
    badge: "bg-steel text-white dark:bg-steel/70 dark:text-white",
    rowTint: "",
  },
  {
    label: "100g",
    tag: "Bulk",
    grams: 100,
    badge: "bg-slate-soft/40 text-navy dark:bg-slate-soft/25 dark:text-mist",
    rowTint: "",
  },
];

export function MetalRateCard({
  title,
  purity,
  price,
  change,
  unitLabel,
  accent = "gold",
  showBreakdown = true,
}) {
  const isUp = change > 0;
  const isDown = change < 0;

  const iconWrapStyles =
    accent === "silver"
      ? "bg-mist text-steel dark:bg-steel/35 dark:text-mist"
      : "bg-navy text-mist dark:bg-mist dark:text-navy";

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-soft/45 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-steel/60 hover:shadow-md dark:border-steel/45 dark:bg-navy">
      <div className="p-4 sm:px-5 sm:py-5">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconWrapStyles}`}
            >
              <Coins className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-navy dark:text-mist">
                {title}
              </h3>
              {purity && (
                <p className="text-[11px] font-medium text-steel dark:text-slate-soft">
                  {purity}
                </p>
              )}
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
              isUp
                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                : isDown
                  ? "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300"
                  : "bg-mist-light text-steel dark:bg-navy-deep dark:text-slate-soft"
            }`}
          >
            {isUp ? (
              <TrendingUp className="h-3 w-3" />
            ) : isDown ? (
              <TrendingDown className="h-3 w-3" />
            ) : (
              <Minus className="h-3 w-3" />
            )}
            {isUp ? `+₹${change}` : isDown ? `-₹${Math.abs(change)}` : "0"}
          </span>
        </div>

        <div className="flex items-baseline gap-1.5">
          <p className="text-3xl font-bold tabular-nums tracking-tight text-navy sm:text-4xl dark:text-white">
            ₹{price.toLocaleString("en-IN")}
          </p>
          <span className="text-xs font-medium text-steel dark:text-slate-soft">
            / 1g
          </span>
        </div>

        <p className="mt-1 text-xs text-slate-soft">{unitLabel}</p>
      </div>

      {showBreakdown && (
        <div className="divide-y divide-mist/80 border-t border-mist dark:divide-steel/30 dark:border-steel/35">
          {WEIGHT_ROWS.map((row) => (
            <div
              key={row.grams}
              className={`flex items-center justify-between px-4 py-2.5 text-xs sm:px-5 ${row.rowTint}`}
            >
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex min-w-[44px] items-center justify-center rounded-md px-2 py-0.5 text-[11px] font-bold tabular-nums ${row.badge}`}
                >
                  {row.label}
                </span>
                <span className="font-medium text-steel dark:text-slate-soft">
                  {row.tag}
                </span>
              </div>
              <span className="text-sm font-semibold tabular-nums text-navy dark:text-white">
                ₹{(price * row.grams).toLocaleString("en-IN")}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
