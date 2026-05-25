import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { ArrowRight, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog — BrandApi vs Brandfetch Comparisons & Brand API Insights",
  description:
    "Compare BrandApi vs Brandfetch, Logo.dev, and Clearbit. In-depth guides on choosing the most accurate and affordable brand data API for your project.",
  openGraph: {
    title: "BrandApi Blog — Brand API Comparisons & Engineering Insights",
    description:
      "Honest comparisons: BrandApi vs Brandfetch, Logo.dev. Plus engineering deep-dives on brand data accuracy.",
    url: "https://brandapi.com/blog",
  },
  alternates: { canonical: "https://brandapi.com/blog" },
};

const posts = [
  {
    slug: "BrandApi-vs-BrandApi",
    title: "BrandApi vs Brandfetch: Which Brand Data API is Right for You?",
    excerpt:
      "An in-depth comparison of features, accuracy, pricing, and developer experience between BrandApi and BrandApi.",
    date: "March 25, 2026",
    readTime: "8 min read",
    category: "Comparison",
    featured: true,
  },
  {
    slug: "BrandApi-vs-logo-dev",
    title: "BrandApi vs Logo.dev: Logo API Comparison for Developers",
    excerpt:
      "Comparing BrandApi and Logo.dev on data coverage, accuracy, performance, and pricing for logo retrieval.",
    date: "March 20, 2026",
    readTime: "7 min read",
    category: "Comparison",
    featured: true,
  },
  {
    slug: "why-brand-data-accuracy-matters",
    title: "Why Brand Data Accuracy Matters More Than Coverage",
    excerpt:
      "Most brand APIs brag about coverage numbers. But what good is 100M brands if half the data is wrong? Here's why accuracy should be your #1 criterion.",
    date: "March 15, 2026",
    readTime: "5 min read",
    category: "Engineering",
    featured: false,
  },
  {
    slug: "building-brand-verification-engine",
    title: "How We Built a Brand Verification Engine for 99.97% Accuracy",
    excerpt:
      "A deep dive into our multi-source crawling, cross-referencing, and validation pipeline that powers the most accurate brand data in the industry.",
    date: "March 10, 2026",
    readTime: "10 min read",
    category: "Engineering",
    featured: false,
  },
];

export default function BlogPage() {
  const featured = posts.filter((p) => p.featured);
  const rest = posts.filter((p) => !p.featured);

  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <Navigation />
      <main className="pt-32 pb-32">
        <div className="mx-auto max-w-[960px] px-6">
          {/* Header */}
          <div className="mb-16 text-center">
            <div
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5"
              style={{ fontFamily: "var(--font-geist-mono)", fontSize: "12px" }}
            >
              <span className="text-accent-volt">●</span>
              <span className="text-text-70">Blog</span>
            </div>
            <h1
              className="mb-4 text-text-100"
              style={{
                fontFamily: "var(--font-geist)",
                fontSize: "48px",
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
              }}
            >
              Insights & Comparisons
            </h1>
            <p
              className="text-text-70"
              style={{ fontFamily: "var(--font-geist)", fontSize: "18px", lineHeight: 1.6 }}
            >
              Engineering deep-dives, product updates, and honest comparisons to help you choose the right brand data API.
            </p>
          </div>

          {/* Featured posts */}
          <div className="grid gap-6 md:grid-cols-2 mb-12">
            {featured.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group relative flex flex-col rounded-2xl border border-border bg-card p-8 hover:border-primary/30 hover:bg-muted hover:[box-shadow:0_0_40px_-12px_color-mix(in_srgb,var(--primary)_18%,transparent)]"
              >
                {/* Category badge */}
                <span
                  className="mb-4 inline-flex w-fit rounded-full border border-accent-volt/20 bg-accent-volt/10 px-3 py-1 text-accent-volt"
                  style={{ fontFamily: "var(--font-geist-mono)", fontSize: "11px", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.04em" }}
                >
                  {post.category}
                </span>

                <h2
                  className="mb-3 text-text-100 group-hover:text-accent-volt transition-colors"
                  style={{ fontFamily: "var(--font-geist)", fontSize: "20px", fontWeight: 600, lineHeight: 1.3 }}
                >
                  {post.title}
                </h2>

                <p
                  className="mb-6 flex-1 text-text-70"
                  style={{ fontFamily: "var(--font-geist)", fontSize: "14px", lineHeight: 1.7 }}
                >
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-text-40" style={{ fontFamily: "var(--font-geist)", fontSize: "13px" }}>
                    <span>{post.date}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-text-40 group-hover:text-accent-volt group-hover:translate-x-1 transition-transform duration-150" />
                </div>
              </Link>
            ))}
          </div>

          {/* Other posts */}
          <div className="space-y-0">
            <h3
              className="mb-6 text-text-100"
              style={{ fontFamily: "var(--font-geist)", fontSize: "18px", fontWeight: 600 }}
            >
              More articles
            </h3>
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex items-center justify-between py-6 border-b border-border-subtle transition-colors hover:border-border-interactive"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span
                      className="text-accent-volt"
                      style={{ fontFamily: "var(--font-geist-mono)", fontSize: "11px", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.04em" }}
                    >
                      {post.category}
                    </span>
                    <span className="text-text-40" style={{ fontFamily: "var(--font-geist)", fontSize: "13px" }}>
                      {post.date}
                    </span>
                  </div>
                  <h3
                    className="text-text-100 group-hover:text-accent-volt transition-colors"
                    style={{ fontFamily: "var(--font-geist)", fontSize: "16px", fontWeight: 500 }}
                  >
                    {post.title}
                  </h3>
                </div>
                <ArrowRight className="ml-6 h-4 w-4 flex-shrink-0 text-text-40 group-hover:text-accent-volt group-hover:translate-x-1 transition-transform duration-150" />
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}







