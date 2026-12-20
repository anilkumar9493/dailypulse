"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import {
  AlertCircle,
  Check,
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
import {
  detectIdentifierType,
  getPasswordChecks,
  getPasswordStrength,
} from "@/lib/auth";

const STRENGTH_COLORS = [
  "bg-slate-soft/40",
  "bg-rose-500",
  "bg-amber-500",
  "bg-sky-500",
  "bg-emerald-500",
];

const STRENGTH_TEXT = [
  "",
  "text-rose-600 dark:text-rose-400",
  "text-amber-600 dark:text-amber-400",
  "text-sky-600 dark:text-sky-400",
  "text-emerald-600 dark:text-emerald-400",
];

export function SignupForm() {
  const router = useRouter();
  const { signup } = useAuth();
  const { t } = useLanguage();
  const { showToast } = useToast();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const detectedType = useMemo(
    () => detectIdentifierType(identifier),
    [identifier]
  );
  const strength = useMemo(() => getPasswordStrength(password), [password]);
  const passwordChecks = useMemo(() => getPasswordChecks(password), [password]);
  const passwordsMatch =
    confirmPassword.length > 0 && password === confirmPassword;

  const clearFieldError = (field) => {
    setErrors((prev) => (prev[field] ? { ...prev, [field]: "" } : prev));
    if (formError) setFormError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!detectedType) {
      nextErrors.identifier = t("auth.errorInvalidIdentifier");
    }
    if (!password) {
      nextErrors.password = t("auth.errorPasswordRequired");
    } else if (password.length < 12) {
      nextErrors.password = t("auth.errorPasswordLength");
    }
    if (confirmPassword !== password) {
      nextErrors.confirmPassword = t("auth.errorPasswordMismatch");
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setFormError("");
    const result = await signup({ identifier, password });
    setSubmitting(false);

    if (!result.ok) {
      setFormError(t(result.errorKey || "auth.errorInvalidIdentifier"));
      return;
    }

    showToast(t("auth.toastSignupSuccess"), "saved");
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
      {formError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[12.5px] font-medium text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-300"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{formError}</span>
        </div>
      )}

      <div>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <label
            htmlFor="signup-identifier"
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
            id="signup-identifier"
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
          htmlFor="signup-password"
          className="mb-1.5 block text-[12.5px] font-semibold text-navy dark:text-mist"
        >
          {t("auth.passwordLabel")}
        </label>
        <div className="relative">
          <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-soft" />
          <input
            id="signup-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            value={password}
            onFocus={() => setPasswordFocused(true)}
            onBlur={() => setPasswordFocused(false)}
            onChange={(event) => {
              setPassword(event.target.value);
              clearFieldError("password");
              if (confirmPassword) clearFieldError("confirmPassword");
            }}
            placeholder={t("auth.passwordPlaceholder")}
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

        {password.length > 0 && (
          <div className="mt-2 space-y-1">
            <div className="grid grid-cols-4 gap-1.5">
              {[1, 2, 3, 4].map((level) => (
                <span
                  key={level}
                  className={`h-1.5 rounded-full transition-colors ${
                    level <= strength.score
                      ? STRENGTH_COLORS[strength.score]
                      : "bg-mist dark:bg-steel/35"
                  }`}
                />
              ))}
            </div>
            <p className="flex items-center justify-between text-[11px] font-medium text-steel dark:text-slate-soft">
              <span>{t("auth.strengthLabel")}</span>
              <span className={STRENGTH_TEXT[strength.score]}>
                {t(strength.labelKey)}
              </span>
            </p>
          </div>
        )}

        {(passwordFocused || password.length > 0 || Boolean(errors.password)) && (
          <ul className="mt-2 grid grid-cols-1 gap-1.5 rounded-xl border border-mist/80 bg-mist-light/45 px-3 py-2 sm:grid-cols-2 dark:border-steel/35 dark:bg-navy-deep/50">
            {[
              { key: "minLength", label: t("auth.reqMinLength"), met: passwordChecks.minLength },
              { key: "mixedCase", label: t("auth.reqMixedCase"), met: passwordChecks.mixedCase },
              { key: "hasNumber", label: t("auth.reqNumber"), met: passwordChecks.hasNumber },
              { key: "hasSymbol", label: t("auth.reqSymbol"), met: passwordChecks.hasSymbol },
            ].map((rule) => (
              <li
                key={rule.key}
                className={`flex items-center gap-1.5 text-[11px] font-medium transition-colors ${
                  rule.met
                    ? "text-emerald-700 dark:text-emerald-400"
                    : "text-steel dark:text-slate-soft"
                }`}
              >
                <span
                  className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    rule.met
                      ? "border-emerald-600 bg-emerald-600 text-white dark:border-emerald-400 dark:bg-emerald-400 dark:text-navy-darkest"
                      : "border-slate-soft/60 bg-transparent dark:border-steel/70"
                  }`}
                >
                  {rule.met && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                </span>
                <span>{rule.label}</span>
              </li>
            ))}
          </ul>
        )}

        {errors.password && (
          <p className="mt-1.5 text-[11.5px] font-medium text-rose-600 dark:text-rose-400">
            {errors.password}
          </p>
        )}
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <label
            htmlFor="signup-confirm-password"
            className="text-[12.5px] font-semibold text-navy dark:text-mist"
          >
            {t("auth.confirmPasswordLabel")}
          </label>
          {passwordsMatch && (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-3 w-3" />
              {t("auth.passwordsMatch")}
            </span>
          )}
        </div>
        <div className="relative">
          <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-soft" />
          <input
            id="signup-confirm-password"
            name="confirmPassword"
            type={showConfirm ? "text" : "password"}
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(event) => {
              setConfirmPassword(event.target.value);
              clearFieldError("confirmPassword");
            }}
            placeholder={t("auth.confirmPasswordPlaceholder")}
            aria-invalid={Boolean(errors.confirmPassword)}
            className={`h-11 w-full rounded-xl border bg-mist-light/50 pl-10 pr-11 text-[13.5px] text-navy placeholder:text-slate-soft/90 transition focus:bg-white focus:outline-none focus:ring-2 dark:bg-navy-deep/80 dark:text-white dark:placeholder:text-slate-soft/60 dark:focus:bg-navy-deep ${
              errors.confirmPassword
                ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/20"
                : passwordsMatch
                  ? "border-emerald-400 focus:border-emerald-500 focus:ring-emerald-500/20 dark:border-emerald-500/70"
                  : "border-slate-soft/45 focus:border-navy focus:ring-navy/15 dark:border-steel/60 dark:focus:border-mist dark:focus:ring-mist/15"
            }`}
          />
          <button
            type="button"
            onClick={() => setShowConfirm((prev) => !prev)}
            aria-label={
              showConfirm ? t("auth.hidePassword") : t("auth.showPassword")
            }
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-soft transition hover:text-navy dark:hover:text-white"
          >
            {showConfirm ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        </div>
        {errors.confirmPassword && (
          <p className="mt-1.5 text-[11.5px] font-medium text-rose-600 dark:text-rose-400">
            {errors.confirmPassword}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-2 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-navy px-4 text-[14px] font-semibold text-white shadow-sm transition hover:bg-steel focus:outline-none focus:ring-2 focus:ring-navy/30 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-mist dark:text-navy dark:hover:bg-white dark:focus:ring-mist/30"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>{t("auth.creatingAccountBtn")}</span>
          </>
        ) : (
          <span>{t("auth.createAccountBtn")}</span>
        )}
      </button>

      <p className="pt-2 text-center text-[13px] text-steel dark:text-slate-soft">
        {t("auth.haveAccount")}{" "}
        <Link
          href="/login"
          className="font-semibold text-navy underline-offset-4 hover:underline dark:text-white"
        >
          {t("auth.goToLogin")}
        </Link>
      </p>
    </form>
  );
}
