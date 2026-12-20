"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Coins, TrendingDown, TrendingUp } from "lucide-react";

const TABS = [
  { key: "gold24k", label: "24K" },
  { key: "gold22k", label: "22K" },
  { key: "silver", label: "Silver" },
];

export function RatesTrendChart({ history = [], city = "Kurnool" }) {
  const [activeKey, setActiveKey] = useState("gold24k");
  const [hoveredIndex, setHoveredIndex] = useState(null);

  if (!history.length) return null;

  const values = history.map((point) => point[activeKey]);
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const range = Math.max(maxVal - minVal, 1);

  const first = values[0];
  const last = values[values.length - 1];
  const diff = last - first;
  const pct = ((diff / first) * 100).toFixed(2);
  const isUp = diff >= 0;

  const width = 560;
  const height = 140;
  const padX = 24;
  const padY = 18;

  const points = history.map((point, index) => {
    const x =
      padX + (index / Math.max(history.length - 1, 1)) * (width - padX * 2);
    const y =
      height -
      padY -
      ((point[activeKey] - minVal) / range) * (height - padY * 2);
    return { x, y, date: point.date, value: point[activeKey] };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");

  const areaPath = `${linePath} L ${points[points.length - 1].x} ${height - padY} L ${points[0].x} ${height - padY} Z`;

  const activePoint = hoveredIndex !== null ? points[hoveredIndex] : points[points.length - 1];

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-soft/45 bg-white p-4 shadow-sm sm:p-5 dark:border-steel/45 dark:bg-navy">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-navy text-mist dark:bg-mist dark:text-navy">
              <Coins className="h-3.5 w-3.5" />
            </span>
            <h2 className="text-sm font-bold text-navy dark:text-mist">
              7-Day Trend · {city}
            </h2>
          </div>

          <div className="mt-2.5 flex items-baseline gap-2">
            <span className="text-2xl font-bold tabular-nums tracking-tight text-navy dark:text-white">
              ₹{activePoint.value.toLocaleString("en-IN")}
            </span>
            <span className="text-xs text-steel dark:text-slate-soft">/ 1g</span>
            <span
              className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                isUp
                  ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                  : "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300"
              }`}
            >
              {isUp ? (
                <TrendingUp className="h-3 w-3" />
              ) : (
                <TrendingDown className="h-3 w-3" />
              )}
              {isUp ? `+₹${diff}` : `-₹${Math.abs(diff)}`} ({isUp ? "+" : ""}
              {pct}%)
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg bg-mist-light p-0.5 dark:bg-navy-deep">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveKey(tab.key)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  activeKey === tab.key
                    ? "bg-navy text-mist shadow-sm dark:bg-mist dark:text-navy"
                    : "text-steel hover:text-navy dark:text-slate-soft dark:hover:text-mist"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <Link
            href="/gold-silver"
            className="inline-flex items-center gap-0.5 text-xs font-semibold text-steel transition hover:text-navy dark:text-slate-soft dark:hover:text-mist"
          >
            More
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>

      <div className="mt-4 w-full">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-36 w-full overflow-visible"
          preserveAspectRatio="none"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <defs>
            <linearGradient id="pulseRateGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-steel)" stopOpacity="0.32" />
              <stop offset="100%" stopColor="var(--color-mist)" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          <line
            x1={padX}
            y1={padY}
            x2={width - padX}
            y2={padY}
            className="stroke-mist dark:stroke-steel/30"
            strokeDasharray="4 4"
          />
          <line
            x1={padX}
            y1={height / 2}
            x2={width - padX}
            y2={height / 2}
            className="stroke-mist dark:stroke-steel/30"
            strokeDasharray="4 4"
          />
          <line
            x1={padX}
            y1={height - padY}
            x2={width - padX}
            y2={height - padY}
            className="stroke-mist dark:stroke-steel/30"
          />

          <path d={areaPath} fill="url(#pulseRateGradient)" />
          <path
            d={linePath}
            fill="none"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="stroke-navy dark:stroke-mist"
          />

          {points.map((point, index) => {
            const isActive =
              hoveredIndex === index ||
              (hoveredIndex === null && index === points.length - 1);
            return (
              <g
                key={point.date}
                onMouseEnter={() => setHoveredIndex(index)}
                className="cursor-pointer"
              >
                <circle cx={point.x} cy={point.y} r={14} fill="transparent" />
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={isActive ? 5 : 3.5}
                  className={
                    isActive
                      ? "fill-navy stroke-white dark:fill-white dark:stroke-navy"
                      : "fill-steel stroke-white dark:fill-slate-soft dark:stroke-navy"
                  }
                  strokeWidth="2"
                />
              </g>
            );
          })}
        </svg>

        <div className="mt-1 flex items-center justify-between px-1 text-[11px] font-medium text-steel dark:text-slate-soft">
          {points.map((point, index) => (
            <span
              key={point.date}
              className={
                hoveredIndex === index ||
                (hoveredIndex === null && index === points.length - 1)
                  ? "font-bold text-navy dark:text-mist"
                  : ""
              }
            >
              {point.date}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
