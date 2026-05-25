"use client";

import { motion } from "motion/react";

const stats = [
  { value: "94ms", label: "Avg response time", context: "P50 latency" },
  { value: "99.9%", label: "Uptime SLA", context: "Last 12 months" },
  { value: "44M+", label: "Brands indexed", context: "Updated daily" },
  { value: "< 5min", label: "Time to first API call", context: "From first request" },
];

export function StatsSection() {
  return (
    <section className="py-[60px] sm:py-[80px] px-4 sm:px-6 bg-bg-surface-1">
      <div className="max-w-[1160px] mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-0">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`flex flex-col items-center justify-center py-6 sm:py-12 ${
                index < stats.length - 1 ? "lg:border-r lg:border-border-subtle" : ""
              }`}
            >
              <div
                className="text-text-100 mb-2 text-[32px] sm:text-[44px] lg:text-[56px]"
                style={{ fontFamily: "var(--font-geist-mono)", fontWeight: 600 }}
              >
                {stat.value}
              </div>
              <div
                style={{ fontFamily: "var(--font-geist)", fontSize: "13px" }}
                className="text-text-70 mb-1 text-center"
              >
                {stat.label}
              </div>
              <div
                style={{ fontFamily: "var(--font-geist-mono)", fontSize: "11px" }}
                className="text-text-40"
              >
                {stat.context}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
