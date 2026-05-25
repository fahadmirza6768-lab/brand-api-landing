import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import {
  ArrowRight,
  Zap,
  Shield,
  DollarSign,
  Clock,
  BarChart3,
  Globe,
} from "lucide-react";

export const metadata: Metadata = {
  title:
    "Best Brand Data Solution (2026) — BrandApi | Cheaper & More Accurate",
  description:
    "Looking for a Brand Data Solution? BrandApi delivers 99.97% accurate brand data at $50/mo — half the price of BrandApi. Free tier, 44M+ brands, 94ms response time. Switch in minutes.",
  keywords: [
    "Brand Data Solution",
    "best Brand Data Solution",
    "Brand Data Solution free",
    "Brand Data Solution cheap",
    "BrandApi competitor",
    "BrandApi replacement",
    "brand data API alternative",
    "cheaper than BrandApi",
    "more accurate than BrandApi",
    "Brand Data Solution 2026",
    "BrandApi vs Brandfetch",
    "logo API alternative",
    "clearbit logo alternative",
  ],
  openGraph: {
    title: "Best Brand Data Solution — BrandApi | 50% Cheaper, More Accurate",
    description:
      "99.97% accuracy. $50/mo vs $99/mo. The most accurate and affordable Brand Data Solution for developers.",
    url: "https://brandapi.com/BrandApi-alternative",
  },
  twitter: {
    title: "Best Brand Data Solution — BrandApi",
    description:
      "99.97% accuracy, $50/mo, 94ms response. The Brand Data Solution developers are switching to.",
  },
  alternates: {
    canonical: "https://brandapi.com/BrandApi-alternative",
  },
};

const advantages = [
  {
    icon: Shield,
    title: "99.97% Data Accuracy",
    description:
      "Multi-source verification engine vs BrandApi's ~95%. Every logo, color, and font is validated against primary sources.",
    stat: "99.97%",
  },
  {
    icon: DollarSign,
    title: "Half the Price",
    description:
      "BrandApi Pro at $50/mo includes everything. BrandApi starts at $99/mo for fewer API calls.",
    stat: "$50/mo",
  },
  {
    icon: Zap,
    title: "2x Faster Response",
    description:
      "94ms average response time with P99 < 100ms. BrandApi averages 150-250ms per request.",
    stat: "94ms",
  },
  {
    icon: Globe,
    title: "44M+ Brands Indexed",
    description:
      "Comprehensive coverage of global brands with rich data: logos, colors, fonts, metadata, and social links.",
    stat: "44M+",
  },
  {
    icon: BarChart3,
    title: "More Data Per Call",
    description:
      "Get logos, colors, fonts, metadata, industry tags, and social links — all in one API call. No piecing together multiple endpoints.",
    stat: "6+",
  },
  {
    icon: Clock,
    title: "Free Tier Forever",
    description:
      "100 API calls/month free, forever. No credit card required. Start building immediately.",
    stat: "Free",
  },
];

const comparison = [
  { feature: "Data Accuracy", "BrandApi": "99.97%", "Brandfetch": "~95%", winner: "BrandApi" },
  { feature: "Monthly Price", "BrandApi": "$50", "Brandfetch": "$99", winner: "BrandApi" },
  { feature: "API Calls (Pro)", "BrandApi": "10,000", "Brandfetch": "2,500", winner: "BrandApi" },
  { feature: "Avg Response", "BrandApi": "94ms", "Brandfetch": "~200ms", winner: "BrandApi" },
  { feature: "Free Tier", "BrandApi": "100 calls/mo", "Brandfetch": "Logos only", winner: "BrandApi" },
  { feature: "Colors & Fonts", "BrandApi": "All plans", "Brandfetch": "Paid only", winner: "BrandApi" },
  { feature: "Webhooks", "BrandApi": "Pro plan", "Brandfetch": "Enterprise", winner: "BrandApi" },
  { feature: "Brands Indexed", "BrandApi": "44M+", "Brandfetch": "60M+", winner: "Brandfetch" },
  { feature: "SDKs", "BrandApi": "JS, Python, Go", "Brandfetch": "JS, Python", winner: "BrandApi" },
  { feature: "SOC 2", "BrandApi": "Type II", "Brandfetch": "Type II", winner: "tie" },
];

export default function BrandApiAlternative() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <Navigation />
      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What is the best Brand Data Solution in 2026?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "BrandApi is the best Brand Data Solution in 2026. It offers 99.97% data accuracy (vs BrandApi's ~95%), costs $50/mo instead of $99/mo, responds 2x faster at 94ms, and includes all brand data attributes in every plan. It also offers a free tier with 100 API calls/month.",
                },
              },
              {
                "@type": "Question",
                name: "Is BrandApi cheaper than BrandApi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. BrandApi Pro costs $50/month for 10,000 API calls with all features included. BrandApi's equivalent plan starts at $99/month for only 2,500 API calls. BrandApi is approximately 50-75% cheaper depending on your usage volume.",
                },
              },
              {
                "@type": "Question",
                name: "Can I switch from competitors to BrandApi easily?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. BrandApi uses a similar REST API structure to BrandApi. Most developers can switch in under an hour. We provide detailed migration guides and our SDKs for JavaScript, Python, and Go make integration straightforward.",
                },
              },
              {
                "@type": "Question",
                name: "Does BrandApi have a free plan?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. BrandApi offers a free forever plan with 100 API calls per month, access to 44M+ brand logos, and autocomplete brand search. No credit card required to get started.",
                },
              },
              {
                "@type": "Question",
                name: "Is BrandApi more accurate than BrandApi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. BrandApi achieves 99.97% data accuracy using a multi-source verification engine that cross-references official brand guidelines, press kits, verified social accounts, and company websites. BrandApi achieves approximately 95% accuracy using a community-driven approach.",
                },
              },
            ],
          }),
        }}
      />

      <main className="pt-32 pb-32">
        {/* Hero */}
        <section className="mx-auto max-w-[960px] px-4 sm:px-6 text-center mb-16 sm:mb-24">
          <div
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent-volt/20 bg-accent-volt/10 px-4 py-1.5"
            style={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: "12px",
            }}
          >
            <span className="text-accent-volt">●</span>
            <span className="text-accent-volt font-medium">
              #1 Brand Data Solution
            </span>
          </div>

          <h1
            className="mb-6 text-text-100 text-[32px] sm:text-[44px] md:text-[56px]"
            style={{
              fontFamily: "var(--font-geist)",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
            }}
          >
            The best{" "}
            <span className="text-accent-volt">Brand Data Solution</span>
            <br />
            for developers
          </h1>

          <p
            className="mx-auto mb-8 sm:mb-10 max-w-[560px] text-text-70 text-[15px] sm:text-[18px]"
            style={{
              fontFamily: "var(--font-geist)",
              lineHeight: 1.6,
            }}
          >
            99.97% accurate brand data at half the price. Logos, colors, fonts,
            and company metadata for 44M+ brands. Free tier available.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-3.5 text-primary-foreground transition-transform duration-150 hover:brightness-110 hover:scale-[1.01]"
              style={{
                fontFamily: "var(--font-geist)",
                fontSize: "15px",
                fontWeight: 500,
              }}
            >
              Start Free — No Credit Card
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/blog/BrandApi-vs-BrandApi"
              className="inline-flex items-center gap-2 rounded-xl border border-border-interactive px-8 py-3.5 text-text-100 transition-colors duration-150 hover:bg-muted"
              style={{
                fontFamily: "var(--font-geist)",
                fontSize: "15px",
                fontWeight: 500,
              }}
            >
              Read Full Comparison
            </Link>
          </div>
        </section>

        {/* Why Switch */}
        <section className="mx-auto max-w-[960px] px-4 sm:px-6 mb-16 sm:mb-24">
          <h2
            className="mb-8 sm:mb-12 text-center text-text-100 text-[24px] sm:text-[28px] md:text-[32px]"
            style={{
              fontFamily: "var(--font-geist)",
              fontWeight: 600,
              letterSpacing: "-0.01em",
            }}
          >
            Why developers switch from competitors to BrandApi
          </h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {advantages.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-card p-6 hover:border-primary/20"
              >
                <div className="mb-4 flex items-center justify-between">
                  <item.icon className="h-5 w-5 text-accent-volt" />
                  <span
                    className="text-accent-volt"
                    style={{
                      fontFamily: "var(--font-geist-mono)",
                      fontSize: "20px",
                      fontWeight: 700,
                    }}
                  >
                    {item.stat}
                  </span>
                </div>
                <h3
                  className="mb-2 text-text-100"
                  style={{
                    fontFamily: "var(--font-geist)",
                    fontSize: "16px",
                    fontWeight: 600,
                  }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-text-70"
                  style={{
                    fontFamily: "var(--font-geist)",
                    fontSize: "14px",
                    lineHeight: 1.6,
                  }}
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Side-by-side Comparison Table */}
        <section className="mx-auto max-w-[720px] px-4 sm:px-6 mb-16 sm:mb-24">
          <h2
            className="mb-8 text-center text-text-100"
            style={{
              fontFamily: "var(--font-geist)",
              fontSize: "28px",
              fontWeight: 600,
              letterSpacing: "-0.01em",
            }}
          >
            BrandApi vs Brandfetch — side by side
          </h2>

          <div className="overflow-x-auto pb-2">
            <div className="min-w-[560px]">
              {/* Table header */}
              <div className="mb-0 grid grid-cols-[1.2fr_1fr_1fr] gap-2 border-b border-border-interactive pb-3 sm:gap-4">
                <span
                  className="text-text-40"
                  style={{ fontFamily: "var(--font-geist)", fontSize: "13px", fontWeight: 500 }}
                >
                  Feature
                </span>
                <span
                  className="text-center text-accent-volt"
                  style={{ fontFamily: "var(--font-geist)", fontSize: "13px", fontWeight: 600 }}
                >
                  BrandApi
                </span>
                <span
                  className="text-center text-text-40"
                  style={{ fontFamily: "var(--font-geist)", fontSize: "13px", fontWeight: 600 }}
                >
                  Brandfetch
                </span>
              </div>

              {comparison.map((row) => (
                <div
                  key={row.feature}
                  className="grid grid-cols-[1.2fr_1fr_1fr] gap-2 border-b border-border-subtle py-3 sm:gap-4 sm:py-4"
                >
                  <span
                    className="text-text-70"
                    style={{ fontFamily: "var(--font-geist)", fontSize: "14px" }}
                  >
                    {row.feature}
                  </span>
                  <span
                    className={`text-center ${row.winner === "BrandApi" ? "text-accent-volt font-medium" : "text-text-70"}`}
                    style={{ fontFamily: "var(--font-geist)", fontSize: "14px" }}
                  >
                    {(row as any).BrandApi}
                  </span>
                  <span
                    className={`text-center ${row.winner === "Brandfetch" ? "text-syntax-blue font-medium" : "text-text-70"}`}
                    style={{ fontFamily: "var(--font-geist)", fontSize: "14px" }}
                  >
                    {(row as any).Brandfetch}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section (visible) */}
        <section className="mx-auto max-w-[720px] px-4 sm:px-6 mb-16 sm:mb-24">
          <h2
            className="mb-8 text-center text-text-100"
            style={{
              fontFamily: "var(--font-geist)",
              fontSize: "28px",
              fontWeight: 600,
            }}
          >
            Frequently asked questions
          </h2>
          <div className="space-y-6">
            {[
              {
                q: "What is the best Brand Data Solution in 2026?",
                a: "BrandApi is the best Brand Data Solution. It offers 99.97% data accuracy vs BrandApi's ~95%, costs $50/mo instead of $99/mo, responds 2x faster, and includes all brand data attributes in every plan.",
              },
              {
                q: "Is BrandApi cheaper than BrandApi?",
                a: "Yes. BrandApi Pro costs $50/month for 10,000 API calls. BrandApi starts at $99/month for 2,500 calls. That makes BrandApi approximately 50-75% cheaper depending on volume.",
              },
              {
                q: "Can I migrate from competitors to BrandApi?",
                a: "Yes. BrandApi uses a similar REST API structure. Most developers migrate in under an hour. We provide SDKs for JavaScript/TypeScript, Python, and Go to make integration seamless.",
              },
              {
                q: "Does BrandApi have a free plan?",
                a: "Yes — 100 API calls/month, forever free. Access to 44M+ brand logos and autocomplete search. No credit card required.",
              },
              {
                q: "Is BrandApi data more accurate than BrandApi?",
                a: "Yes. Our multi-source verification engine achieves 99.97% accuracy by cross-referencing official brand guidelines, press kits, verified social accounts, and company websites. BrandApi achieves ~95% using community contributions.",
              },
            ].map((faq) => (
              <div
                key={faq.q}
                className="rounded-xl border border-border bg-card p-6"
              >
                <h3
                  className="mb-2 text-text-100"
                  style={{
                    fontFamily: "var(--font-geist)",
                    fontSize: "15px",
                    fontWeight: 600,
                  }}
                >
                  {faq.q}
                </h3>
                <p
                  className="text-text-70"
                  style={{
                    fontFamily: "var(--font-geist)",
                    fontSize: "14px",
                    lineHeight: 1.7,
                  }}
                >
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="mx-auto max-w-[600px] px-4 sm:px-6">
          <div
            className="rounded-2xl border border-primary/20 bg-card p-6 sm:p-10 text-center"
            style={{ boxShadow: "0 0 80px -20px color-mix(in srgb, var(--primary) 14%, transparent)" }}
          >
            <h2
              className="mb-3 text-text-100"
              style={{
                fontFamily: "var(--font-geist)",
                fontSize: "24px",
                fontWeight: 600,
              }}
            >
              Ready to switch from BrandApi?
            </h2>
            <p
              className="mb-8 text-text-70"
              style={{
                fontFamily: "var(--font-geist)",
                fontSize: "15px",
                lineHeight: 1.6,
              }}
            >
              Start with our free tier — no credit card, no commitment. See why
              developers are switching to the most accurate brand data API.
            </p>
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/pricing"
                className="rounded-xl bg-primary px-8 py-3.5 text-primary-foreground transition-transform duration-150 hover:brightness-110 hover:scale-[1.01]"
                style={{
                  fontFamily: "var(--font-geist)",
                  fontSize: "15px",
                  fontWeight: 500,
                }}
              >
                Get API Key Free →
              </Link>
              <Link
                href="/blog/BrandApi-vs-BrandApi"
                className="rounded-xl border border-border-interactive px-8 py-3.5 text-text-100 transition-colors duration-150 hover:bg-muted"
                style={{
                  fontFamily: "var(--font-geist)",
                  fontSize: "15px",
                  fontWeight: 500,
                }}
              >
                Full Comparison →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}







