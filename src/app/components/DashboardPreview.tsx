"use client";

import { motion } from "framer-motion";
import { BarChart3, Key, ShieldCheck, Zap } from "lucide-react";

export function DashboardPreview() {
  return (
    <section className="py-24 px-6 bg-bg-page relative overflow-hidden">
      <div className="max-w-[1160px] mx-auto text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span style={{ fontFamily: 'var(--font-geist-mono)', fontSize: '11px', fontWeight: 500, letterSpacing: '0.12em' }}
                className="text-accent-volt uppercase mb-4 block">
            Developer Portal
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-text-100 mb-6" style={{ fontFamily: 'var(--font-geist)' }}>
            Manage everything in one place
          </h2>
          <p className="text-text-70 max-w-[600px] mx-auto" style={{ fontFamily: 'var(--font-geist)' }}>
            Our developer dashboard gives you full control over your API keys, usage quotas, and webhook configurations.
          </p>
        </motion.div>
      </div>

      <div className="max-w-[1200px] mx-auto relative">
        {/* Dashboard Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative group"
        >
          {/* Glass background */}
          <div className="absolute inset-0 bg-accent-volt/5 blur-[100px] rounded-full opacity-30 group-hover:opacity-50 transition-opacity" />
          
          <div className="relative bg-bg-surface-1 border border-border-subtle rounded-2xl shadow-2xl overflow-hidden aspect-[16/10] md:aspect-[16/9]">
            {/* Sidebar Mockup */}
            <div className="absolute left-0 top-0 bottom-0 w-16 md:w-64 border-r border-border-subtle bg-bg-surface-2 hidden md:block">
              <div className="p-6">
                <div className="w-8 h-8 bg-accent-volt rounded-lg mb-8" />
                <div className="space-y-6">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-bg-surface-1 rounded" />
                      <div className="h-2 w-24 bg-bg-surface-1 rounded" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Content Mockup */}
            <div className="absolute left-0 md:left-64 right-0 top-0 bottom-0 p-8">
              <div className="flex justify-between items-center mb-8">
                <div className="h-6 w-32 bg-bg-surface-2 rounded" />
                <div className="h-8 w-8 bg-bg-surface-2 rounded-full" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {[
                  { icon: Zap, label: "Usage", val: "84%" },
                  { icon: ShieldCheck, label: "Safety", val: "100%" },
                  { icon: BarChart3, label: "Requests", val: "442k" }
                ].map((stat, i) => (
                  <div key={i} className="bg-bg-surface-2 border border-border-subtle p-6 rounded-xl">
                    <stat.icon className="w-5 h-5 text-accent-volt mb-4" />
                    <div className="h-2 w-16 bg-bg-surface-1 rounded mb-2" />
                    <div className="text-2xl font-bold text-text-100">{stat.val}</div>
                  </div>
                ))}
              </div>

              {/* Chart Mockup */}
              <div className="bg-bg-surface-2 border border-border-subtle p-8 rounded-xl h-64 relative overflow-hidden">
                <div className="flex gap-2 items-end h-full">
                  {[40, 70, 45, 90, 65, 80, 50, 85, 95, 60, 75, 55].map((h, i) => (
                    <motion.div 
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${h}%` }}
                      transition={{ delay: i * 0.05, duration: 0.5 }}
                      className="flex-1 bg-accent-volt/20 rounded-t-sm"
                    />
                  ))}
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-bg-surface-1/80 backdrop-blur px-6 py-3 rounded-full border border-border-subtle shadow-xl">
                    <span className="text-sm font-bold text-accent-volt flex items-center gap-2">
                      <Key className="w-4 h-4" />
                      Live API Keys
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}



