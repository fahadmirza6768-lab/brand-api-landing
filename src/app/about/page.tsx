import type { Metadata } from "next";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { AboutContent } from "./AboutContent";

export const metadata: Metadata = {
  title: "About — Why We Built the Most Accurate Brand Data Solution",
  description:
    "BrandApi was built because existing brand APIs (BrandApi, Logo.dev, Clearbit) returned outdated data. Our verification engine delivers 99.97% accuracy for 44M+ brands.",
  openGraph: {
    title: "About BrandApi — The Most Accurate Brand Data API",
    description:
      "We built BrandApi because Legacy brand APIs aren't accurate enough. 99.97% data accuracy, 44M+ brands, $50/mo.",
    url: "https://brandapi.com/about",
  },
  alternates: { canonical: "https://brandapi.com/about" },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-bg-page text-text-100 antialiased">
      <Navigation />
      <main>
        <AboutContent />
      </main>
      <Footer />
    </div>
  );
}







