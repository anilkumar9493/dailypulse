"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  Smartphone,
  UserRound,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { useToast } from "@/context/ToastContext";
import { detectIdentifierType } from "@/lib/auth";

export function LoginForm() {
  const router = useRouter();
  const { login } = useAuth();
  const { t } = useLanguage();
  const { showToast } = useToast();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [formErrorKey, setFormErrorKey] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const detectedType = useMemo(
    () => detectIdentifierType(identifier),
    [identifier]
  );

  const clearFieldError = (field) => {
    setErrors((prev) => (prev[field] ? { ...prev, [field]: "" } : prev));
    if (formErrorKey) setFormErrorKey("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!detectedType) {
      nextErrors.identifier = t("auth.errorInvalidIdentifier");
    }
    if (!password) {
      nextErrors.password = t("auth.errorPasswordRequired");
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setFormErrorKey("");
    const result = await login({ identifier, password, remember });
    setSubmitting(false);

    if (!result.ok) {
      setFormErrorKey(result.errorKey || "auth.errorInvalidCredentials");
      return;
    }

    showToast(t("auth.toastLoginSuccess"), "saved");
    router.push("/");
  };

  const IdentifierIcon =
    detectedType === "email"
      ? Mail
      : detectedType === "mobile"
        ? Smartphone
        : UserRound;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {formErrorKey && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[12.5px] font-medium text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-300"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <div className="space-y-1">
            <p>{t(formErrorKey)}</p>
            {formErrorKey === "auth.errorAccountNotFound" && (
              <Link
                href="/signup"
                className="inline-block font-semibold underline underline-offset-2"
              >
                {t("auth.goToSignup")}
              </Link>
            )}
          </div>
        </div>
      )}

      <div>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <label
            htmlFor="login-identifier"
            className="text-[12.5px] font-semibold text-navy dark:text-mist"
          >
            {t("auth.identifierLabel")}
          </label>
          {detectedType && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10.5px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
              <CheckCircle2 className="h-3 w-3" />
              {detectedType === "email"
                ? t("auth.identifierEmailTag")
                : t("auth.identifierMobileTag")}
            </span>
          )}
        </div>
        <div className="relative">
          <IdentifierIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-soft" />
          <input
            id="login-identifier"
            name="identifier"
            type="text"
            autoComplete="username"
            inputMode="email"
            value={identifier}
            onChange={(event) => {
              setIdentifier(event.target.value);
              clearFieldError("identifier");
            }}
            placeholder={t("auth.identifierPlaceholder")}
            aria-invalid={Boolean(errors.identifier)}
            className={`h-11 w-full rounded-xl border bg-mist-light/50 pl-10 pr-4 text-[13.5px] text-navy placeholder:text-slate-soft/90 transition focus:bg-white focus:outline-none focus:ring-2 dark:bg-navy-deep/80 dark:text-white dark:placeholder:text-slate-soft/60 dark:focus:bg-navy-deep ${
              errors.identifier
                ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/20"
                : "border-slate-soft/45 focus:border-navy focus:ring-navy/15 dark:border-steel/60 dark:focus:border-mist dark:focus:ring-mist/15"
            }`}
          />
        </div>
        {errors.identifier && (
          <p className="mt-1.5 text-[11.5px] font-medium text-rose-600 dark:text-rose-400">
            {errors.identifier}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="login-password"
          className="mb-1.5 block text-[12.5px] font-semibold text-navy dark:text-mist"
        >
          {t("auth.passwordLabel")}
        </label>
        <div className="relative">
          <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-soft" />
          <input
            id="login-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              clearFieldError("password");
            }}
            placeholder={t("auth.loginPasswordPlaceholder")}
            aria-invalid={Boolean(errors.password)}
            className={`h-11 w-full rounded-xl border bg-mist-light/50 pl-10 pr-11 text-[13.5px] text-navy placeholder:text-slate-soft/90 transition focus:bg-white focus:outline-none focus:ring-2 dark:bg-navy-deep/80 dark:text-white dark:placeholder:text-slate-soft/60 dark:focus:bg-navy-deep ${
              errors.password
                ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/20"
                : "border-slate-soft/45 focus:border-navy focus:ring-navy/15 dark:border-steel/60 dark:focus:border-mist dark:focus:ring-mist/15"
            }`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={
              showPassword ? t("auth.hidePassword") : t("auth.showPassword")
            }
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-soft transition hover:text-navy dark:hover:text-white"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        </div>
        {errors.password && (
          <p className="mt-1.5 text-[11.5px] font-medium text-rose-600 dark:text-rose-400">
            {errors.password}
          </p>
        )}
      </div>

      <label className="flex cursor-pointer items-center gap-2.5 select-none pt-0.5">
        <input
          type="checkbox"
          checked={remember}
          onChange={(event) => setRemember(event.target.checked)}
          className="h-4 w-4 rounded border-slate-soft text-navy accent-navy focus:ring-navy/30 dark:border-steel dark:accent-mist"
        />
        <span className="text-[12.5px] font-medium text-steel dark:text-slate-soft">
          {t("auth.rememberMe")}
        </span>
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="mt-2 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-navy px-4 text-[14px] font-semibold text-white shadow-sm transition hover:bg-steel focus:outline-none focus:ring-2 focus:ring-navy/30 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-mist dark:text-navy dark:hover:bg-white dark:focus:ring-mist/30"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>{t("auth.signingInBtn")}</span>
          </>
        ) : (
          <span>{t("auth.signInBtn")}</span>
        )}
      </button>

      <p className="pt-2 text-center text-[13px] text-steel dark:text-slate-soft">
        {t("auth.noAccount")}{" "}
        <Link
          href="/signup"
          className="font-semibold text-navy underline-offset-4 hover:underline dark:text-white"
        >
          {t("auth.goToSignup")}
        </Link>
      </p>
    </form>
  );
}
