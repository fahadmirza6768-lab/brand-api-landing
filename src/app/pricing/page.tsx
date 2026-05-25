import type { Metadata } from "next";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { PricingContent } from "./PricingContent";

export const metadata: Metadata = {
  title: "Pricing — 50% Cheaper Than BrandApi | Free Tier Available",
  description:
    "BrandApi pricing starts free. Pro at $50/mo vs BrandApi's $99/mo — half the price, higher accuracy. 10,000 API calls, all brand data, priority support included.",
  openGraph: {
    title: "BrandApi Pricing — Half the Price of BrandApi",
    description:
      "Free tier + Pro at $50/mo. Most accurate brand data API at half the price of BrandApi. No hidden fees.",
    url: "https://brandapi.com/pricing",
  },
  twitter: {
    title: "BrandApi Pricing — 50% Cheaper Than BrandApi",
    description:
      "Free tier available. Pro plan $50/mo vs BrandApi $99/mo. 99.97% accuracy, 10K API calls.",
  },
  alternates: {
    canonical: "https://brandapi.com/pricing",
  },
};

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-bg-page text-text-100 antialiased">
      <Navigation />
      <main>
        <PricingContent />
      </main>
      <Footer />
    </div>
  );
}







