"use client";

import { AuthShell } from "@/components/auth/AuthShell";
import { LoginForm } from "@/components/auth/LoginForm";
import { useLanguage } from "@/context/LanguageContext";

export function LoginPageClient() {
  const { t } = useLanguage();

  return (
    <AuthShell
      title={t("auth.loginTitle")}
      subtitle={t("auth.loginSubtitle")}
    >
      <LoginForm />
    </AuthShell>
  );
}
