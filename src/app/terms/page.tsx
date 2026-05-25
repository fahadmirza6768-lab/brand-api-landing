import type { Metadata } from "next";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "BrandApi Terms of Service — the terms governing your use of our brand data API and related services.",
  openGraph: {
    title: "Terms of Service | BrandApi",
    description: "Terms of Service for the BrandApi platform.",
    url: "https://brandapi.com/terms",
  },
  alternates: { canonical: "https://brandapi.com/terms" },
};

const lastUpdated = "March 1, 2026";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-bg-page text-text-100 antialiased">
      <Navigation />
      <main className="pt-32 pb-32">
        <article className="mx-auto max-w-[720px] px-6">
          {/* Header */}
          <div className="mb-12">
            <p
              className="mb-3 text-text-40"
              style={{ fontFamily: "var(--font-geist-mono)", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.06em" }}
            >
              Last updated: {lastUpdated}
            </p>
            <h1
              className="mb-4 text-text-100"
              style={{ fontFamily: "var(--font-geist)", fontSize: "40px", fontWeight: 700, lineHeight: 1.15, letterSpacing: "-0.02em" }}
            >
              Terms of Service
            </h1>
            <p
              className="text-text-70"
              style={{ fontFamily: "var(--font-geist)", fontSize: "16px", lineHeight: 1.7 }}
            >
              These Terms of Service (&quot;Terms&quot;) govern your access to and use of the BrandApi platform, including our API, website, and related services.
            </p>
          </div>

          {/* Content */}
          <div className="space-y-10 [&_h2]:text-text-100 [&_h2]:mb-4 [&_p]:text-text-70 [&_p]:leading-[1.8] [&_ul]:text-text-70 [&_ul]:leading-[1.8] [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_li]:text-text-70"
            style={{ fontFamily: "var(--font-geist)", fontSize: "15px" }}
          >
            <section>
              <h2 className="text-xl font-semibold">1. Acceptance of Terms</h2>
              <p>By accessing or using BrandApi, you agree to be bound by these Terms. If you do not agree, you may not use the service. If you are using BrandApi on behalf of an organization, you represent that you have the authority to bind that organization to these Terms.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">2. API Access and Usage</h2>
              <p className="mb-3">Your use of the BrandApi is subject to the following:</p>
              <ul>
                <li><strong className="text-text-100">API Keys:</strong> You are responsible for maintaining the confidentiality of your API keys. Do not share or expose API keys in client-side code, public repositories, or insecure environments.</li>
                <li><strong className="text-text-100">Rate Limits:</strong> Each plan has defined rate limits. Exceeding these limits may result in throttled or suspended access.</li>
                <li><strong className="text-text-100">Acceptable Use:</strong> You may not use BrandApi to scrape, mirror, or redistribute brand data as a standalone dataset. Our API is intended for integration into your applications.</li>
                <li><strong className="text-text-100">Caching:</strong> You may cache API responses for up to 30 days on paid plans. Free plan users are subject to fair use caching policies.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold">3. Account Registration</h2>
              <p>To access the API, you must create an account and provide accurate, complete information. You are responsible for all activity that occurs under your account. Notify us immediately if you suspect unauthorized access.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">4. Billing and Payments</h2>
              <ul>
                <li><strong className="text-text-100">Free Plan:</strong> The Free plan provides limited API access at no cost, subject to fair use limits.</li>
                <li><strong className="text-text-100">Pro Plan:</strong> $50/month, billed monthly. You may cancel at any time; access continues until the end of the billing period.</li>
                <li><strong className="text-text-100">Refunds:</strong> We do not offer refunds for partial billing periods. If you cancel, you will not be charged for subsequent periods.</li>
                <li><strong className="text-text-100">Price Changes:</strong> We will provide at least 30 days&apos; notice before changing prices for existing subscribers.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold">5. Intellectual Property</h2>
              <p>BrandApi and its underlying technology, documentation, and design are the intellectual property of BrandApi Inc. Brand data returned by the API (logos, colors, fonts) belongs to the respective brand owners. Your use of such data must comply with the applicable brand&apos;s usage guidelines.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">6. Data Accuracy</h2>
              <p>We strive for the highest data accuracy in the industry. However, brand data is provided &quot;as is&quot; without warranty of absolute completeness or accuracy. Brands may update their assets at any time, and there may be a brief delay before our index reflects those changes.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">7. Limitation of Liability</h2>
              <p>To the maximum extent permitted by law, BrandApi Inc. shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses resulting from your use of our services.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">8. Service Availability</h2>
              <p>We target 99.9% uptime for paid plans. However, we do not guarantee uninterrupted service. Scheduled maintenance windows will be communicated in advance. We are not liable for downtime caused by factors outside our reasonable control.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">9. Termination</h2>
              <p>We may suspend or terminate your access if you violate these Terms, abuse the API, or engage in activity that harms other users. Upon termination, your right to use the API ceases immediately. You may terminate your account at any time from your dashboard.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">10. Governing Law</h2>
              <p>These Terms are governed by the laws of the State of Delaware, United States, without regard to conflict of law principles. Any disputes shall be resolved in the courts of Delaware.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">11. Changes to These Terms</h2>
              <p>We may update these Terms from time to time. Material changes will be communicated via email to registered users at least 30 days before taking effect. Continued use after changes constitutes acceptance.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">12. Contact</h2>
              <p>For questions about these Terms, contact us at:</p>
              <div className="mt-3 rounded-xl border border-border-subtle bg-bg-surface-1 p-6">
                <p className="text-text-100 font-medium">BrandApi Inc.</p>
                <p className="text-text-70">Email: legal@brandapi.com</p>
              </div>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}







