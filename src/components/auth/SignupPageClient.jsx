"use client";

import { AuthShell } from "@/components/auth/AuthShell";
import { SignupForm } from "@/components/auth/SignupForm";
import { useLanguage } from "@/context/LanguageContext";

export function SignupPageClient() {
  const { t } = useLanguage();

  return (
    <AuthShell
      title={t("auth.signupTitle")}
      subtitle={t("auth.signupSubtitle")}
    >
      <SignupForm />
    </AuthShell>
  );
}
