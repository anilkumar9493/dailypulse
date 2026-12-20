import Link from "next/link";
import { MapPin, TrendingDown, TrendingUp } from "lucide-react";
import { getTopStateMetalRates } from "@/lib/metals";
import { getDictionary } from "@/i18n";

function ChangeTag({ value }) {
  if (value === 0) return null;
  const isUp = value > 0;
  return (
    <span
      className={`inline-flex items-center gap-0.5 text-[10px] font-semibold ${
        isUp ? "text-emerald-300" : "text-rose-300"
      }`}
    >
      {isUp ? (
        <TrendingUp className="h-2.5 w-2.5" />
      ) : (
        <TrendingDown className="h-2.5 w-2.5" />
      )}
      {isUp ? `+${value}` : `${value}`}
    </span>
  );
}

export async function MetalsTicker() {
  const topStates = await getTopStateMetalRates();
  const dict = getDictionary();
  const loopRates = [...topStates, ...topStates];

  return (
    <div className="relative z-30 w-full border-b border-white/10 bg-navy text-mist md:sticky md:top-[64px] dark:bg-navy-darkest">
      <div className="mx-auto flex w-full max-w-[1280px] items-center gap-3 px-4 py-1.5 text-[11.5px] sm:px-6 lg:px-8">
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[10.5px] font-semibold tracking-wide text-mist">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {dict.ticker.label}
        </span>

        <div className="ticker-container relative flex-1 overflow-hidden">
          <div className="animate-ticker items-center gap-10">
            {loopRates.map((rate, idx) => (
              <Link
                key={`${rate.state}-${idx}`}
                href={`/gold-silver?state=${encodeURIComponent(rate.state)}`}
                className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap rounded-full bg-white/5 px-3.5 py-1 ring-1 ring-white/10 transition hover:bg-white/15 hover:ring-white/25"
              >
                <span className="inline-flex items-center gap-1 font-semibold text-white">
                  <MapPin className="h-3 w-3 text-slate-soft" />
                  {rate.state}
                </span>

                <span className="h-3 w-px bg-white/15" />

                <span className="inline-flex items-center gap-1">
                  <span className="text-slate-soft">24K</span>
                  <strong className="font-semibold tabular-nums text-white">
                    ₹{rate.gold24k.toLocaleString("en-IN")}
                  </strong>
                  <ChangeTag value={rate.gold24kChange} />
                </span>

                <span className="h-3 w-px bg-white/15" />

                <span className="inline-flex items-center gap-1">
                  <span className="text-slate-soft">22K</span>
                  <strong className="font-semibold tabular-nums text-white">
                    ₹{rate.gold22k.toLocaleString("en-IN")}
                  </strong>
                  <ChangeTag value={rate.gold22kChange} />
                </span>

                <span className="h-3 w-px bg-white/15" />

                <span className="inline-flex items-center gap-1">
                  <span className="text-slate-soft">Silver</span>
                  <strong className="font-semibold tabular-nums text-white">
                    ₹{rate.silver.toLocaleString("en-IN")}
                  </strong>
                  <ChangeTag value={rate.silverChange} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
