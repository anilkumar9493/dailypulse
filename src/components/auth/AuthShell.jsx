"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookmarkCheck,
  Coins,
  Globe2,
  Newspaper,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { LanguageToggle } from "@/components/layout/LanguageToggle";

export function AuthShell({ title, subtitle, children }) {
  const router = useRouter();
  const { t } = useLanguage();
  const { skipAuth } = useAuth();
  const { showToast } = useToast();

  const handleSkip = () => {
    skipAuth();
    showToast(t("auth.toastSkipped"), "info");
    router.push("/");
  };

  const features = [
    {
      icon: Coins,
      title: t("auth.featureRatesTitle"),
      desc: t("auth.featureRatesDesc"),
    },
    {
      icon: Globe2,
      title: t("auth.featureLangTitle"),
      desc: t("auth.featureLangDesc"),
    },
    {
      icon: BookmarkCheck,
      title: t("auth.featureSavedTitle"),
      desc: t("auth.featureSavedDesc"),
    },
  ];

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-mist-light text-navy transition-colors dark:bg-navy-deep dark:text-mist">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-steel/15 blur-3xl dark:bg-steel/20" />
        <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-navy/10 blur-3xl dark:bg-slate-soft/10" />
      </div>

      <header className="relative z-10 mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-mist shadow-sm transition group-hover:bg-steel dark:bg-mist dark:text-navy dark:group-hover:bg-white">
            <Newspaper className="h-[18px] w-[18px]" />
          </span>
          <span className="text-[18px] font-bold tracking-tight text-navy dark:text-white">
            {siteConfig.appName}
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
          <button
            type="button"
            onClick={handleSkip}
            title={t("auth.skipHint")}
            className="group inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-soft/55 bg-white/90 px-4 text-[13px] font-semibold text-navy shadow-sm backdrop-blur-sm transition hover:border-navy hover:bg-navy hover:text-white focus:outline-none focus:ring-2 focus:ring-steel/50 dark:border-steel/60 dark:bg-navy/90 dark:text-mist dark:hover:border-mist dark:hover:bg-mist dark:hover:text-navy"
          >
            <span>{t("auth.skip")}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-[1160px] flex-1 items-center justify-center px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <div className="grid w-full overflow-hidden rounded-3xl border border-slate-soft/35 bg-white/95 shadow-[0_24px_60px_-20px_rgba(25,36,51,0.22)] backdrop-blur-md lg:grid-cols-[1.05fr_1fr] dark:border-steel/40 dark:bg-navy/90 dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]">
          <aside className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#121b26] via-[#27374d] to-[#3c5670] p-10 text-mist lg:flex">
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
                backgroundSize: "24px 24px",
              }}
            />
            <div className="pointer-events-none absolute -right-16 top-16 h-56 w-56 rounded-full bg-emerald-400/15 blur-3xl" />

            <div className="relative space-y-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11.5px] font-semibold tracking-wide text-mist backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                {t("auth.heroBadge")}
              </span>

              <h2 className="text-[32px] font-bold leading-[1.15] tracking-tight text-white">
                {t("auth.heroTitle")}
              </h2>

              <p className="max-w-md text-[14.5px] leading-relaxed text-mist/80">
                {t("auth.heroDesc")}
              </p>
            </div>

            <div className="relative mt-8 space-y-3">
              {features.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.06] p-3.5 backdrop-blur-sm transition hover:bg-white/[0.1]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-semibold text-white">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-[12px] leading-relaxed text-mist/75">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </aside>

          <section className="flex flex-col justify-center p-6 sm:p-9 lg:p-11">
            <div className="mb-6 flex items-center justify-between gap-2 sm:hidden">
              <LanguageToggle />
              <ThemeToggle />
            </div>

            <div className="mb-6">
              <h1 className="text-[24px] font-bold tracking-tight text-navy sm:text-[26px] dark:text-white">
                {title}
              </h1>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-steel dark:text-slate-soft">
                {subtitle}
              </p>
            </div>

            {children}
          </section>
        </div>
      </main>
    </div>
  );
}
