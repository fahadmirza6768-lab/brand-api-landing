import type { ReactNode } from "react";
import { CookieConsentLoader } from "../components/CookieConsentLoader";
import { Footer } from "../components/Footer";
import { Navigation } from "../components/Navigation";

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <Navigation />
      {children}
      <Footer />
      <CookieConsentLoader />
    </div>
  );
}
