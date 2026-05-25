"use client";

import { motion } from "framer-motion";
import { Target, Zap, Shield, Eye, Globe } from "lucide-react";
import Link from "next/link";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const stats = [
  { value: "44M+", label: "Brands indexed" },
  { value: "99.97%", label: "Data accuracy" },
  { value: "94ms", label: "Avg response time" },
  { value: "99.9%", label: "Uptime SLA" },
];

const values = [
  {
    icon: Target,
    title: "Accuracy first",
    description:
      "Every data point is verified against primary sources. We don't guess — we crawl, validate, and cross-reference to deliver the most accurate brand data in the industry.",
  },
  {
    icon: Zap,
    title: "Developer experience",
    description:
      "Clean REST APIs, consistent response schemas, and instant integration. We obsess over making your first API call take less than 5 minutes.",
  },
  {
    icon: Shield,
    title: "Enterprise-grade reliability",
    description:
      "SOC 2 Type II certified, 99.9% uptime SLA, and sub-100ms P99 latency. We're built for the traffic patterns that real products generate.",
  },
  {
    icon: Eye,
    title: "Transparency",
    description:
      "No hidden fees, no surprise rate limits, no vendor lock-in. Our pricing is simple and our API contracts are stable — because your production app depends on it.",
  },
];

const timeline = [
  {
    year: "2023",
    title: "The problem",
    description:
      "We were building a fintech onboarding flow and needed brand logos for 10,000+ companies. Every existing API returned outdated logos, wrong colors, or simply didn't have the brand. We knew there had to be a better way.",
  },
  {
    year: "2024",
    title: "Building the engine",
    description:
      "We built a proprietary crawling and verification engine that continuously indexes brand assets from primary sources — official websites, brand guidelines, press kits, and verified social accounts.",
  },
  {
    year: "2025",
    title: "Public launch",
    description:
      "BrandApi launched with coverage for 44M+ brands, achieving 99.97% data accuracy — the highest in the industry. Hundreds of developers integrated within the first month.",
  },
  {
    year: "2026",
    title: "Scaling up",
    description:
      "Trusted by startups and Fortune 500 companies alike. Serving millions of API calls monthly with enterprise-grade reliability and expanding our brand data coverage daily.",
  },
];

export function AboutContent() {
  return (
    <section className="pt-32 pb-0">
      {/* Hero */}
      <motion.div {...fadeUp} className="mx-auto max-w-[720px] px-6 text-center">
        <div
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5"
          style={{ fontFamily: "var(--font-geist-mono)", fontSize: "12px" }}
        >
          <span className="text-accent-volt">●</span>
          <span className="text-text-70">Our Mission</span>
        </div>
        <h1
          className="mb-6 text-text-100 text-[32px] sm:text-[40px] md:text-[48px]"
          style={{
            fontFamily: "var(--font-geist)",
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
          }}
        >
          The world&apos;s most accurate{" "}
          <span className="text-accent-volt">brand data</span>
        </h1>
        <p
          className="text-text-70"
          style={{ fontFamily: "var(--font-geist)", fontSize: "18px", lineHeight: 1.7 }}
        >
          We believe every developer should have instant access to verified,
          up-to-date brand assets. No more scraping websites, no more outdated
          logos, no more guessing hex codes.
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mx-auto mt-16 grid max-w-[900px] grid-cols-2 gap-4 px-6 md:grid-cols-4"
      >
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-border bg-card p-6 text-center"
          >
            <p
              className="text-accent-volt"
              style={{ fontFamily: "var(--font-geist)", fontSize: "32px", fontWeight: 700 }}
            >
              {s.value}
            </p>
            <p
              className="mt-1 text-text-40"
              style={{ fontFamily: "var(--font-geist)", fontSize: "13px" }}
            >
              {s.label}
            </p>
          </div>
        ))}
      </motion.div>

      {/* Story timeline */}
      <div className="mx-auto mt-32 max-w-[720px] px-6">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-12 text-center text-text-100"
          style={{ fontFamily: "var(--font-geist)", fontSize: "28px", fontWeight: 600 }}
        >
          Our story
        </motion.h2>

        <div className="relative space-y-0">
          {/* Timeline line */}
          <div className="absolute left-[23px] top-0 bottom-0 w-px bg-border-subtle md:left-[23px]" />

          {timeline.map((item, i) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="relative flex gap-6 pb-12"
            >
              {/* Dot */}
              <div className="relative z-10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border border-border bg-muted">
                <span
                  className="text-accent-volt"
                  style={{ fontFamily: "var(--font-geist-mono)", fontSize: "12px", fontWeight: 600 }}
                >
                  {item.year}
                </span>
              </div>
              {/* Content */}
              <div className="pt-1">
                <h3
                  className="mb-2 text-text-100"
                  style={{ fontFamily: "var(--font-geist)", fontSize: "18px", fontWeight: 600 }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-text-70"
                  style={{ fontFamily: "var(--font-geist)", fontSize: "14px", lineHeight: 1.7 }}
                >
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Values */}
      <div className="mx-auto mt-20 max-w-[960px] px-6">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-12 text-center text-text-100"
          style={{ fontFamily: "var(--font-geist)", fontSize: "28px", fontWeight: 600 }}
        >
          What we stand for
        </motion.h2>

        <div className="grid gap-6 md:grid-cols-2">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="rounded-2xl border border-border bg-card p-8 transition-colors hover:border-border-interactive"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-muted">
                <v.icon className="h-5 w-5 text-accent-volt" />
              </div>
              <h3
                className="mb-2 text-text-100"
                style={{ fontFamily: "var(--font-geist)", fontSize: "16px", fontWeight: 600 }}
              >
                {v.title}
              </h3>
              <p
                className="text-text-70"
                style={{ fontFamily: "var(--font-geist)", fontSize: "14px", lineHeight: 1.7 }}
              >
                {v.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto mt-32 max-w-[640px] px-6 pb-32 text-center"
      >
        <div className="rounded-2xl border border-primary/20 bg-card p-12"
          style={{ boxShadow: "0 0 80px -20px color-mix(in srgb, var(--primary) 14%, transparent)" }}
        >
          <Globe className="mx-auto mb-4 h-8 w-8 text-accent-volt" />
          <h2
            className="mb-3 text-text-100"
            style={{ fontFamily: "var(--font-geist)", fontSize: "24px", fontWeight: 600 }}
          >
            Ready to build with accurate brand data?
          </h2>
          <p
            className="mb-8 text-text-70"
            style={{ fontFamily: "var(--font-geist)", fontSize: "15px", lineHeight: 1.6 }}
          >
            Join hundreds of developers who trust BrandApi for their brand data needs.
          </p>
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/pricing"
              className="rounded-xl bg-primary px-6 py-3 text-primary-foreground transition-transform duration-150 hover:brightness-110 hover:scale-[1.01]"
              style={{ fontFamily: "var(--font-geist)", fontSize: "14px", fontWeight: 500 }}
            >
              Get API Key →
            </Link>
            <Link
              href="http://localhost:3300"
              className="rounded-xl border border-border-interactive px-6 py-3 text-text-100 transition-colors duration-150 hover:bg-muted"
              style={{ fontFamily: "var(--font-geist)", fontSize: "14px", fontWeight: 500 }}
            >
              View Documentation
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}






