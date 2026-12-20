import { siteConfig } from "@/config/site";
import { LoginPageClient } from "@/components/auth/LoginPageClient";

export const metadata = {
  title: `Sign In — ${siteConfig.appName}`,
  description: `Sign in to your ${siteConfig.appName} account with your registered email or mobile number.`,
};

export default function LoginPage() {
  return <LoginPageClient />;
}
