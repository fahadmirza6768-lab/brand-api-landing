"use client";

import { motion } from "motion/react";
import { Activity, Shield, Zap } from "lucide-react";

const signals = [
  {
    icon: Activity,
    title: 'All systems operational',
    detail: 'Live uptime indicator',
    color: 'text-status-green',
    link: '#status',
  },
  {
    icon: Shield,
    title: 'SOC 2 Type II',
    detail: 'Bank-grade compliance',
    color: 'text-syntax-blue',
    link: '#security',
  },
  {
    icon: Zap,
    title: '< 100ms P99 latency',
    detail: 'Performance commitment',
    color: 'text-accent-volt',
    link: '#sla',
  },
];

export function TrustSignals() {
  return (
    <section className="py-[60px] sm:py-[80px] px-4 sm:px-6">
      <div className="max-w-[1160px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {signals.map((signal, index) => {
            const Icon = signal.icon;
            return (
              <motion.a
                key={index}
                href={signal.link}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -2 }}
                className="flex items-start gap-4 bg-bg-surface-1 border border-border-subtle rounded-lg p-6 hover:border-border-interactive"
              >
                <div className={`${signal.color} flex-shrink-0`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-geist)', fontSize: '15px', fontWeight: 500 }}
                      className="text-text-100 mb-1">
                    {signal.title}
                  </h3>
                  <p style={{ fontFamily: 'var(--font-geist-mono)', fontSize: '12px' }}
                     className="text-text-70">
                    {signal.detail}
                  </p>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}





