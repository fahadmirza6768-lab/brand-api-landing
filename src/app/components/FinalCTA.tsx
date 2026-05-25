"use client";

import { motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { DASHBOARD_URL } from "@/lib/site";

const reassurances = ["Free tier forever", "99.9% uptime SLA", "Cancel anytime"];

export function FinalCTA() {
  return (
    <section className="relative min-h-[70vh] sm:min-h-screen flex items-center justify-center px-4 sm:px-6 overflow-hidden">
      {/* Subtle volt gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at center, color-mix(in srgb, var(--primary) 10%, transparent) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-[600px] mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2
            className="text-text-100 mb-4 sm:mb-6 text-[32px] sm:text-[44px] md:text-[56px]"
            style={{ fontFamily: "var(--font-geist)", fontWeight: 600, lineHeight: 1.1 }}
          >
            Your first API call is free.
          </h2>

          <p
            className="text-text-70 mb-8 sm:mb-12 text-[15px] sm:text-[18px]"
            style={{ fontFamily: "var(--font-geist)", lineHeight: 1.6 }}
          >
            No credit card. No rate limits on the free tier. Real data immediately.
          </p>

          {/* Primary CTA - largest on page */}
          <a
            href={DASHBOARD_URL}
            className="mx-auto px-8 bg-primary text-primary-foreground rounded-md hover:brightness-110 transition-transform duration-150 hover:scale-[1.01] flex items-center justify-center gap-3 mb-6"
            style={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: "15px",
              fontWeight: 500,
              height: "52px",
              width: "240px",
            }}
          >
            Get API Key
            <ArrowRight className="w-5 h-5" />
          </a>

          {/* Secondary link */}
          <Link
            href="/pricing"
            className="inline-block text-text-40 hover:text-text-70 transition-colors mb-12"
            style={{ fontFamily: "var(--font-geist)", fontSize: "14px" }}
          >
            View pricing
          </Link>

          {/* Reassurance labels */}
          <div className="flex flex-wrap justify-center gap-6">
            {reassurances.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-2"
                style={{ fontFamily: "var(--font-geist-mono)", fontSize: "12px" }}
              >
                <Check className="w-3 h-3 text-status-green" />
                <span className="text-text-40">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
