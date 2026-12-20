import { siteConfig } from "@/config/site";
import { SignupPageClient } from "@/components/auth/SignupPageClient";

export const metadata = {
  title: `Sign Up — ${siteConfig.appName}`,
  description: `Create your ${siteConfig.appName} account with email or mobile number.`,
};

export default function SignupPage() {
  return <SignupPageClient />;
}
