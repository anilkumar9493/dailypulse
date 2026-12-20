"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LogOut, UserRound } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { useToast } from "@/context/ToastContext";
import { formatUserLabel } from "@/lib/auth";

export function AuthMenu() {
  const { user, isLoaded, logout } = useAuth();
  const { t } = useLanguage();
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [open]);

  if (!isLoaded) {
    return (
      <span className="inline-flex h-9 w-9 shrink-0 rounded-lg border border-slate-soft/35 bg-mist-light/60 sm:w-[82px] dark:border-steel/45 dark:bg-navy-deep/70" />
    );
  }

  if (!user) {
    return (
      <Link
        href="/login"
        className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-navy px-2.5 text-[12.5px] font-semibold text-white shadow-sm transition hover:bg-steel sm:px-3.5 dark:bg-mist dark:text-navy dark:hover:bg-white"
      >
        <UserRound className="h-3.5 w-3.5 shrink-0" />
        <span className="hidden sm:inline">{t("nav.signIn")}</span>
      </Link>
    );
  }

  const label = formatUserLabel(user);
  const initial = user.identifier.charAt(0).toUpperCase();

  const handleLogout = () => {
    logout();
    setOpen(false);
    showToast(t("auth.toastLogoutSuccess"), "info");
  };

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={t("nav.account")}
        className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-soft/45 bg-mist-light/85 pl-1.5 pr-2 text-[12.5px] font-semibold text-navy transition hover:bg-mist sm:pr-2.5 dark:border-steel/60 dark:bg-navy-deep dark:text-mist dark:hover:bg-steel/40"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-navy text-[11px] font-bold text-white dark:bg-mist dark:text-navy">
          {initial}
        </span>
        <span className="hidden max-w-[110px] truncate lg:inline">{label}</span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl border border-slate-soft/40 bg-white p-1.5 shadow-lg dark:border-steel/50 dark:bg-navy"
        >
          <div className="border-b border-mist px-3 py-2 dark:border-steel/35">
            <p className="text-[10.5px] font-semibold uppercase tracking-wide text-slate-soft">
              {t("nav.account")}
            </p>
            <p className="mt-0.5 truncate text-[12.5px] font-semibold text-navy dark:text-white">
              {label}
            </p>
          </div>
          <button
            type="button"
            role="menuitem"
            onClick={handleLogout}
            className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-[12.5px] font-medium text-rose-600 transition hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>{t("nav.signOut")}</span>
          </button>
        </div>
      )}
    </div>
  );
}
