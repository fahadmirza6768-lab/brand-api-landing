import type { Metadata } from "next";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "BrandApi Privacy Policy — how we collect, use, and protect your data when you use our brand data API.",
  openGraph: {
    title: "Privacy Policy | BrandApi",
    description: "How we protect your data.",
    url: "https://brandapi.com/privacy",
  },
  alternates: { canonical: "https://brandapi.com/privacy" },
};

const lastUpdated = "March 1, 2026";

export default function PrivacyPage() {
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
              Privacy Policy
            </h1>
            <p
              className="text-text-70"
              style={{ fontFamily: "var(--font-geist)", fontSize: "16px", lineHeight: 1.7 }}
            >
              At BrandApi, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our API services and website.
            </p>
          </div>

          {/* Content */}
          <div className="space-y-10 [&_h2]:text-text-100 [&_h2]:mb-4 [&_p]:text-text-70 [&_p]:leading-[1.8] [&_ul]:text-text-70 [&_ul]:leading-[1.8] [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_li]:text-text-70"
            style={{ fontFamily: "var(--font-geist)", fontSize: "15px" }}
          >
            <section>
              <h2 className="text-xl font-semibold">1. Information We Collect</h2>
              <p className="mb-3">We collect information that you provide directly to us:</p>
              <ul>
                <li><strong className="text-text-100">Account Information:</strong> When you register for an API key, we collect your name, email address, and organization name.</li>
                <li><strong className="text-text-100">Payment Information:</strong> When you subscribe to a paid plan, payment is processed by Stripe. We do not store your full credit card number.</li>
                <li><strong className="text-text-100">Usage Data:</strong> API call logs, request timestamps, endpoints accessed, and response codes for rate limiting and analytics.</li>
                <li><strong className="text-text-100">Communications:</strong> When you contact support or provide feedback, we retain that correspondence.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold">2. How We Use Your Information</h2>
              <ul>
                <li>Providing, maintaining, and improving our API services</li>
                <li>Processing transactions and managing subscriptions</li>
                <li>Monitoring API usage for rate limiting and abuse prevention</li>
                <li>Sending service-critical notifications (downtime, breaking changes)</li>
                <li>Responding to support requests</li>
                <li>Analyzing usage patterns to improve performance</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold">3. Data Sharing</h2>
              <p>We do not sell your personal information. We may share data with:</p>
              <ul>
                <li><strong className="text-text-100">Service Providers:</strong> Stripe (payments), Vercel (hosting), and monitoring services necessary to run our infrastructure.</li>
                <li><strong className="text-text-100">Legal Requirements:</strong> When required by law, subpoena, or to protect our rights.</li>
                <li><strong className="text-text-100">Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold">4. Data Security</h2>
              <p>We implement industry-standard security measures including:</p>
              <ul>
                <li>TLS 1.3 encryption for all API traffic</li>
                <li>SOC 2 Type II compliance</li>
                <li>API key hashing and secure storage</li>
                <li>Regular penetration testing and security audits</li>
                <li>Role-based access controls for internal systems</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold">5. Data Retention</h2>
              <p>We retain your account information for as long as your account is active. API usage logs are retained for 90 days. You may request deletion of your data at any time by emailing privacy@brandapi.com.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">6. Your Rights</h2>
              <p>Depending on your jurisdiction, you may have the right to:</p>
              <ul>
                <li>Access, correct, or delete your personal data</li>
                <li>Object to or restrict data processing</li>
                <li>Data portability</li>
                <li>Withdraw consent at any time</li>
              </ul>
              <p className="mt-3">To exercise any of these rights, contact us at privacy@brandapi.com.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">7. Cookies</h2>
              <p>Our website uses essential cookies to maintain session state and preferences. We do not use tracking or advertising cookies. Our API does not use cookies.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">8. Changes to This Policy</h2>
              <p>We may update this Privacy Policy from time to time. We will notify registered users via email of any material changes. Continued use of our services after changes constitutes acceptance.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">9. Contact Us</h2>
              <p>If you have questions about this Privacy Policy, contact us at:</p>
              <div className="mt-3 rounded-xl border border-border-subtle bg-bg-surface-1 p-6">
                <p className="text-text-100 font-medium">BrandApi Inc.</p>
                <p className="text-text-70">Email: privacy@brandapi.com</p>
              </div>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}







