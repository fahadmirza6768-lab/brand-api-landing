"use client";

import { motion } from "framer-motion";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { ShieldCheck, Lock, EyeOff, Server, Key, FileLock2 } from "lucide-react";

const features = [
  {
    icon: Lock,
    title: "Encryption at Rest & Transit",
    description: "All data is encrypted using AES-256 at rest and TLS 1.3 in transit. We ensure your API keys and brand data are never exposed.",
  },
  {
    icon: ShieldCheck,
    title: "SOC 2 Type II Certified",
    description: "Our security controls are independently audited to meet the highest industry standards for data protection and privacy.",
  },
  {
    icon: EyeOff,
    title: "Privacy by Design",
    description: "We don't track your end-users. Our API requests are stateless and we never sell or share your usage data with third parties.",
  },
  {
    icon: Server,
    title: "Isolated Infrastructure",
    description: "Customer data is logically isolated. Our production environment is separated from development and staging with strict IAM policies.",
  },
  {
    icon: Key,
    title: "Fine-grained API Keys",
    description: "Create scoped API keys with specific permissions (read-only, search-only) and IP whitelisting for maximum control.",
  },
  {
    icon: FileLock2,
    title: "Regular Penetration Testing",
    description: "We conduct quarterly third-party penetration tests and continuous automated vulnerability scanning of our entire stack.",
  },
];

export default function Security() {
  return (
    <div className="min-h-screen bg-bg-page text-text-100 antialiased">
      <Navigation />
      
      <main className="pt-32 pb-32">
        <div className="mx-auto max-w-[1160px] px-6">
          {/* Hero Section */}
          <div className="flex flex-col md:flex-row items-center gap-16 mb-32">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex-1"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-volt/10 border border-accent-volt/20 mb-8">
                <ShieldCheck className="w-4 h-4 text-accent-volt" />
                <span className="text-[11px] font-bold text-accent-volt uppercase tracking-wider" style={{ fontFamily: 'var(--font-geist-mono)' }}>Trusted by Enterprise</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-[1.1]" style={{ fontFamily: 'var(--font-geist)' }}>
                Security at the core of <span className="text-accent-volt">everything</span> we build.
              </h1>
              <p className="text-text-70 text-lg leading-relaxed mb-10" style={{ fontFamily: 'var(--font-geist)' }}>
                At BrandApi, we treat your data with the highest level of security. From encryption to compliance, we ensure your infrastructure is safe and reliable.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="px-4 py-2 rounded-lg bg-bg-surface-1 border border-border-subtle flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-status-green" />
                  <span className="text-xs font-bold" style={{ fontFamily: 'var(--font-geist-mono)' }}>SOC 2 TYPE II</span>
                </div>
                <div className="px-4 py-2 rounded-lg bg-bg-surface-1 border border-border-subtle flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-status-green" />
                  <span className="text-xs font-bold" style={{ fontFamily: 'var(--font-geist-mono)' }}>GDPR COMPLIANT</span>
                </div>
                <div className="px-4 py-2 rounded-lg bg-bg-surface-1 border border-border-subtle flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-status-green" />
                  <span className="text-xs font-bold" style={{ fontFamily: 'var(--font-geist-mono)' }}>ISO 27001</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="flex-1 relative"
            >
              <div className="absolute inset-0 bg-accent-volt/10 blur-[100px] rounded-full" />
              <div className="relative p-12 rounded-[40px] bg-bg-surface-1 border border-border-interactive shadow-2xl">
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <p className="text-4xl font-bold text-text-100">99.9%</p>
                    <p className="text-xs text-text-40 uppercase font-bold">Uptime SLA</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-4xl font-bold text-text-100">256</p>
                    <p className="text-xs text-text-40 uppercase font-bold">Bit Encryption</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-4xl font-bold text-text-100">Zero</p>
                    <p className="text-xs text-text-40 uppercase font-bold">Data Breaches</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-4xl font-bold text-text-100">24/7</p>
                    <p className="text-xs text-text-40 uppercase font-bold">Monitoring</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Security Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-bg-surface-1 border border-border-subtle hover:border-border-interactive"
              >
                <div className="w-12 h-12 rounded-xl bg-bg-surface-2 flex items-center justify-center mb-6">
                  <f.icon className="w-6 h-6 text-accent-volt" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-text-100" style={{ fontFamily: 'var(--font-geist)' }}>
                  {f.title}
                </h3>
                <p className="text-text-70 text-sm leading-relaxed" style={{ fontFamily: 'var(--font-geist)' }}>
                  {f.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Compliance Logos Placeholder */}
          <div className="mt-32 pt-16 border-t border-border-subtle text-center">
            <p className="text-xs font-bold text-text-40 uppercase tracking-[0.2em] mb-12">Security Partners & Certifications</p>
            <div className="flex flex-wrap justify-center items-center gap-16 opacity-30 grayscale contrast-125">
              <span className="text-xl font-black italic tracking-tighter">Vanta</span>
              <span className="text-xl font-black italic tracking-tighter">Drata</span>
              <span className="text-xl font-black italic tracking-tighter">Stripe</span>
              <span className="text-xl font-black italic tracking-tighter">AWS</span>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
