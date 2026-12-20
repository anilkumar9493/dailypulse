import { Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { ToastProvider } from "@/context/ToastContext";
import { AuthProvider } from "@/context/AuthContext";
import { AppShell } from "@/components/layout/AppShell";
import { Navbar } from "@/components/layout/Navbar";
import { MetalsTicker } from "@/components/layout/MetalsTicker";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: `${siteConfig.appName} — ${siteConfig.tagline}`,
  description: siteConfig.tagline,
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: siteConfig.appName,
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f141e" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang={siteConfig.defaultLang} className={inter.variable} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col bg-mist-light text-navy antialiased transition-colors dark:bg-navy-deep dark:text-mist">
        <ThemeProvider>
          <LanguageProvider>
            <ToastProvider>
              <AuthProvider>
                <AppShell
                  navbar={<Navbar />}
                  ticker={<MetalsTicker />}
                  footer={<Footer />}
                  mobileNav={<MobileBottomNav />}
                >
                  {children}
                </AppShell>
              </AuthProvider>
            </ToastProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
