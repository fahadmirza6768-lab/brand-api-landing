"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, Zap, Shield, Clock, Headphones, ChevronDown } from "lucide-react";

/* ─── Plan Data ─── */
const plans = [
  {
    id: "free",
    name: "Free",
    tagline: "Free forever",
    price: "$0",
    period: "",
    description:
      "The simplest way to get started with brand data. No credit card required.",
    cta: "Start building now",
    ctaStyle: "secondary" as const,
    features: [
      "Access 44M+ brand logos",
      "Autocomplete brand names",
      "100 API calls / month",
      "Community support",
      "No attribution required",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "Most popular",
    price: "$50",
    period: "/mo",
    description:
      "Full access to all brand attributes. Built for production apps.",
    cta: "Get started",
    ctaStyle: "primary" as const,
    features: [
      "Everything in Free, plus:",
      "Access all brand attributes",
      "Colors, fonts & metadata",
      "10,000 API calls / month",
      "Priority support",
      "Real-time data indexing",
      "Webhook notifications",
    ],
  },
];

/* ─── Comparison Table Data ─── */
const comparisonSections = [
  {
    title: "Data access",
    rows: [
      { feature: "Access", free: "Brand logos", pro: "All brand attributes" },
      { feature: "Rate limit", free: "100 calls / month", pro: "10,000 calls / month" },
      { feature: "Data caching", free: false, pro: "30 days" },
      { feature: "Real-time data indexing", free: false, pro: true },
      { feature: "Autocomplete brand names", free: true, pro: true },
      { feature: "Webhook notifications", free: false, pro: true },
    ],
  },
  {
    title: "Service and support",
    rows: [
      { feature: "Support", free: "Community", pro: "Priority" },
      { feature: "Response time SLA", free: false, pro: "< 24 hours" },
      { feature: "Integration assistance", free: false, pro: true },
    ],
  },
];

/* ─── FAQ Data ─── */
const faqs = [
  {
    q: "Can I switch from Free to Pro anytime?",
    a: "Yes! You can upgrade to Pro at any time from your dashboard. Your API calls and data access will be upgraded immediately. No downtime.",
  },
  {
    q: "What happens if I exceed my API call limit?",
    a: "On the Free plan, additional requests will return a 429 rate limit error. On the Pro plan, we offer soft limits — you'll receive an email notification and can continue making requests. We'll reach out to discuss your usage.",
  },
  {
    q: "Do you offer annual billing?",
    a: "Not yet, but it's coming soon. When available, annual billing will include a 20% discount — $480/year instead of $600.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major credit cards (Visa, Mastercard, Amex) through Stripe. For enterprise agreements, we also support wire transfers and invoicing.",
  },
  {
    q: "Is there an enterprise plan?",
    a: "Yes! For teams needing unlimited access, custom SLAs, dedicated support, or on-premise deployment, contact us at enterprise@brandapi.com and we'll build a plan tailored to your needs.",
  },
  {
    q: "Can I cancel my subscription?",
    a: "Absolutely. You can cancel anytime from your dashboard. You'll retain Pro access until the end of your current billing cycle, then automatically downgrade to Free.",
  },
];

/* ─── Subcomponents ─── */

function PlanCard({
  plan,
  index,
}: {
  plan: (typeof plans)[0];
  index: number;
}) {
  const isPro = plan.ctaStyle === "primary";

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 * index, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex flex-col rounded-2xl border p-8 ${
        isPro
          ? "border-primary/30 bg-card"
          : "border-border bg-card hover:border-border-interactive"
      }`}
      style={
        isPro
          ? {
              boxShadow:
                "0 0 60px -12px color-mix(in srgb, var(--primary) 20%, transparent), 0 0 24px -4px color-mix(in srgb, var(--primary) 12%, transparent)",
            }
          : undefined
      }
    >
      {/* Glow ring for Pro */}
      {isPro && (
        <div
          className="pointer-events-none absolute -inset-[1px] rounded-2xl"
          style={{
            background:
              "linear-gradient(135deg, color-mix(in srgb, var(--primary) 28%, transparent) 0%, color-mix(in srgb, var(--primary) 8%, transparent) 50%, color-mix(in srgb, var(--primary) 18%, transparent) 100%)",
            mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            maskComposite: "exclude",
            padding: "1px",
          }}
        />
      )}

      {/* Popular badge */}
      {isPro && (
        <div className="absolute -top-3 left-8">
          <span
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-primary-foreground"
            style={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            <Zap className="h-3 w-3" />
            Most Popular
          </span>
        </div>
      )}

      {/* Plan header */}
      <div className="mb-6">
        <h3
          className={`mb-1 ${isPro ? "text-accent-volt" : "text-text-100"}`}
          style={{ fontFamily: "var(--font-geist)", fontSize: "18px", fontWeight: 600 }}
        >
          {plan.name}
        </h3>
        <p
          className="text-text-40"
          style={{ fontFamily: "var(--font-geist)", fontSize: "13px" }}
        >
          {plan.tagline}
        </p>
      </div>

      {/* Price */}
      <div className="mb-2 flex items-baseline gap-1">
        <span
          className="text-text-100"
          style={{ fontFamily: "var(--font-geist)", fontSize: "56px", fontWeight: 700, lineHeight: 1 }}
        >
          {plan.price}
        </span>
        {plan.period && (
          <span
            className="text-text-70"
            style={{ fontFamily: "var(--font-geist)", fontSize: "16px" }}
          >
            {plan.period}
          </span>
        )}
      </div>

      {/* Description */}
      <p
        className="mb-8 text-text-70"
        style={{ fontFamily: "var(--font-geist)", fontSize: "14px", lineHeight: 1.6 }}
      >
        {plan.description}
      </p>

      {/* CTA */}
      <button
        className={`mb-8 w-full rounded-xl py-3.5 text-center transition-transform duration-150 ${
          isPro
            ? "bg-primary text-primary-foreground hover:brightness-110 hover:scale-[1.01] active:scale-[0.99]"
            : "border border-border-interactive bg-transparent text-text-100 hover:bg-muted hover:border-text-40 active:scale-[0.99]"
        }`}
        style={{ fontFamily: "var(--font-geist)", fontSize: "14px", fontWeight: 500 }}
      >
        {plan.cta}
      </button>

      {/* Divider */}
      <div className="mb-6 border-t border-border-subtle" />

      {/* Features label */}
      <p
        className="mb-4 text-text-70"
        style={{ fontFamily: "var(--font-geist)", fontSize: "13px", fontWeight: 500 }}
      >
        What&apos;s included:
      </p>

      {/* Features list */}
      <ul className="flex flex-col gap-3.5">
        {plan.features.map((feat) => (
          <li key={feat} className="flex items-start gap-3">
            <Check
              className={`mt-0.5 h-4 w-4 flex-shrink-0 ${
                isPro ? "text-accent-volt" : "text-status-green"
              }`}
            />
            <span
              className="text-text-70"
              style={{ fontFamily: "var(--font-geist)", fontSize: "14px", lineHeight: 1.5 }}
            >
              {feat}
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function ComparisonTable() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="mx-auto mt-24 max-w-[900px] px-4 sm:mt-32 sm:px-6"
    >
      {/* Section header */}
      <div className="mb-12 text-center">
        <h2
          className="mb-3 text-text-100"
          style={{ fontFamily: "var(--font-geist)", fontSize: "28px", fontWeight: 600 }}
        >
          Compare plans in detail
        </h2>
        <p
          className="text-text-70"
          style={{ fontFamily: "var(--font-geist)", fontSize: "16px" }}
        >
          Everything you need to pick the right plan
        </p>
      </div>

      <div className="overflow-x-auto pb-2">
        <div className="min-w-[620px]">
          {/* Table header */}
          <div className="grid grid-cols-[1.5fr_1fr_1fr] border-b border-border-subtle pb-4 sm:grid-cols-[1fr_1fr_1fr]">
            <div />
            <div className="text-center">
              <span
                className="text-text-100"
                style={{ fontFamily: "var(--font-geist)", fontSize: "15px", fontWeight: 600 }}
              >
                Free
              </span>
              <p
                className="mt-1 text-text-40"
                style={{ fontFamily: "var(--font-geist)", fontSize: "13px" }}
              >
                Get started for free
              </p>
            </div>
            <div className="text-center">
              <span
                className="text-accent-volt"
                style={{ fontFamily: "var(--font-geist)", fontSize: "15px", fontWeight: 600 }}
              >
                Pro
              </span>
              <p
                className="mt-1 text-text-40"
                style={{ fontFamily: "var(--font-geist)", fontSize: "13px" }}
              >
                $50/mo
              </p>
            </div>
          </div>

          {/* Table sections */}
          {comparisonSections.map((section) => (
            <div key={section.title} className="mt-8">
              <h3
                className="mb-4 text-text-100"
                style={{ fontFamily: "var(--font-geist)", fontSize: "15px", fontWeight: 600 }}
              >
                {section.title}
              </h3>
              {section.rows.map((row) => (
                <div
                  key={row.feature}
                  className="grid grid-cols-[1.5fr_1fr_1fr] border-b border-border-subtle py-3 sm:grid-cols-[1fr_1fr_1fr] sm:py-4"
                >
                  <span
                    className="text-text-70"
                    style={{ fontFamily: "var(--font-geist)", fontSize: "14px" }}
                  >
                    {row.feature}
                  </span>
                  <div className="flex justify-center">
                    <CellValue value={row.free} />
                  </div>
                  <div className="flex justify-center">
                    <CellValue value={row.pro} isPro />
                  </div>
                </div>
              ))}
            </div>
          ))}

          {/* Bottom CTA row */}
          <div className="mt-8 grid grid-cols-[1.5fr_1fr_1fr] gap-4 sm:grid-cols-[1fr_1fr_1fr]">
            <div />
            <div className="flex justify-center">
              <button
                className="rounded-xl border border-border-interactive px-6 py-3 text-text-100 transition-transform duration-150 hover:bg-muted hover:border-text-40 active:scale-[0.98]"
                style={{ fontFamily: "var(--font-geist)", fontSize: "13px", fontWeight: 500 }}
              >
                Start for free
              </button>
            </div>
            <div className="flex justify-center">
              <button
                className="rounded-xl bg-primary px-6 py-3 text-primary-foreground transition-transform duration-150 hover:brightness-110 hover:scale-[1.01] active:scale-[0.98]"
                style={{ fontFamily: "var(--font-geist)", fontSize: "13px", fontWeight: 500 }}
              >
                Get started
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function CellValue({ value, isPro }: { value: boolean | string; isPro?: boolean }) {
  if (value === true)
    return <Check className={`h-5 w-5 ${isPro ? "text-accent-volt" : "text-status-green"}`} />;
  if (value === false)
    return <X className="h-5 w-5 text-text-40" />;
  return (
    <span
      className={isPro ? "text-text-100 font-medium" : "text-text-70"}
      style={{ fontFamily: "var(--font-geist)", fontSize: "14px" }}
    >
      {value}
    </span>
  );
}

function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="mx-auto mt-24 max-w-[720px] px-4 pb-24 sm:mt-32 sm:px-6 sm:pb-32"
    >
      <h2
        className="mb-12 text-center text-text-100"
        style={{ fontFamily: "var(--font-geist)", fontSize: "28px", fontWeight: 600 }}
      >
        Frequently asked questions
      </h2>

      <div className="space-y-0">
        {faqs.map((faq, i) => {
          const isOpen = openIdx === i;
          return (
            <div key={i} className="border-b border-border-subtle">
              <button
                onClick={() => setOpenIdx(isOpen ? null : i)}
                className="flex w-full items-center justify-between py-5 text-left transition-colors hover:text-accent-volt group"
                style={{ fontFamily: "var(--font-geist)", fontSize: "15px", fontWeight: 500 }}
              >
                <span className="pr-8 text-text-100 group-hover:text-accent-volt transition-colors">
                  {faq.q}
                </span>
                <motion.div
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="h-5 w-5 flex-shrink-0 text-text-40" />
                </motion.div>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p
                      className="pb-5 text-text-70"
                      style={{
                        fontFamily: "var(--font-geist)",
                        fontSize: "14px",
                        lineHeight: 1.7,
                      }}
                    >
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
}

function TrustBadges() {
  const badges = [
    { icon: Shield, label: "SOC 2 Type II", sublabel: "Certified" },
    { icon: Clock, label: "< 100ms", sublabel: "P99 Latency" },
    { icon: Zap, label: "99.9%", sublabel: "Uptime SLA" },
    { icon: Headphones, label: "Priority", sublabel: "Support" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="mx-auto mt-16 sm:mt-20 flex max-w-[800px] flex-wrap items-center justify-center gap-6 sm:gap-8 px-4 sm:px-6"
    >
      {badges.map((b) => (
        <div key={b.label} className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-muted">
            <b.icon className="h-4 w-4 text-accent-volt" />
          </div>
          <div>
            <p
              className="text-text-100"
              style={{ fontFamily: "var(--font-geist)", fontSize: "14px", fontWeight: 600 }}
            >
              {b.label}
            </p>
            <p
              className="text-text-40"
              style={{ fontFamily: "var(--font-geist)", fontSize: "12px" }}
            >
              {b.sublabel}
            </p>
          </div>
        </div>
      ))}
    </motion.div>
  );
}

/* ─── Main Component ─── */

export function PricingContent() {
  return (
    <section className="pb-0 pt-28 sm:pt-32">
      {/* Hero heading */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-[640px] px-4 text-center sm:px-6"
      >
        <h1
          className="mb-4 text-text-100 text-[32px] sm:text-[40px] md:text-[48px]"
          style={{ fontFamily: "var(--font-geist)", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.02em" }}
        >
          Simple, transparent pricing
        </h1>
        <p
          className="text-text-70"
          style={{ fontFamily: "var(--font-geist)", fontSize: "18px", lineHeight: 1.6 }}
        >
          Start free and scale when you&apos;re ready. No hidden fees, no surprises.
        </p>
      </motion.div>

      {/* Trust badges */}
      <TrustBadges />

      {/* Pricing cards */}
      <div className="mx-auto mt-16 grid max-w-[840px] grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2">
        {plans.map((plan, i) => (
          <PlanCard key={plan.id} plan={plan} index={i} />
        ))}
      </div>

      {/* Comparison table */}
      <ComparisonTable />

      {/* FAQ */}
      <FAQSection />
    </section>
  );
}






