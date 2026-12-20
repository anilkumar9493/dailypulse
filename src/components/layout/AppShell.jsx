"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { BackToTop } from "@/components/layout/BackToTop";

const AUTH_ROUTES = ["/login", "/signup"];

export function AppShell({ navbar, ticker, footer, mobileNav, children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, skipped, isLoaded } = useAuth();
  const isAuthPage = AUTH_ROUTES.some((route) => pathname.startsWith(route));
  const shouldRedirectToLogin = isLoaded && !user && !skipped && !isAuthPage;
  const showGateOverlay = !isAuthPage && (!isLoaded || shouldRedirectToLogin);

  useEffect(() => {
    if (shouldRedirectToLogin) {
      router.replace("/login");
    }
  }, [shouldRedirectToLogin, router]);

  if (isAuthPage) {
    return <>{children}</>;
  }

  return (
    <>
      {navbar}
      {ticker}
      <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {children}
      </main>
      {footer}
      <BackToTop />
      {mobileNav}
      {showGateOverlay && (
        <div
          aria-busy="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-mist-light dark:bg-navy-deep"
        >
          <span className="h-8 w-8 animate-spin rounded-full border-2 border-slate-soft/40 border-t-navy dark:border-steel/40 dark:border-t-mist" />
        </div>
      )}
    </>
  );
}
