"use client";

import { motion } from "framer-motion";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { CheckCircle2, Clock } from "lucide-react";

import { Sidebar } from "../components/Sidebar";

const systems = [
  { name: "Brand API (REST)", status: "operational", uptime: "99.98%" },
  { name: "Logo API (CDN)", status: "operational", uptime: "100%" },
  { name: "Brand Search Engine", status: "operational", uptime: "99.95%" },
  { name: "Webhook Delivery", status: "operational", uptime: "99.99%" },
  { name: "Management Dashboard", status: "operational", uptime: "99.90%" },
];

const incidents = [
  {
    date: "April 12, 2026",
    title: "Partial API Latency Increase",
    status: "Resolved",
    description: "We experienced increased latency in our European region due to a Tier 1 provider issue. Service was restored within 14 minutes.",
  },
  {
    date: "March 05, 2026",
    title: "Scheduled Maintenance",
    status: "Completed",
    description: "Successful upgrade of our core database clusters. Zero downtime was observed during the migration.",
  },
];

export default function Status() {
  return (
    <div className="min-h-screen bg-bg-page text-text-100 antialiased">
      <Navigation />
      
      <main className="pt-32 pb-32">
        <div className="mx-auto max-w-[1160px] px-6">
          <div className="flex gap-16">
            <Sidebar />

            <div className="flex-1">
              {/* Header Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-10 rounded-3xl bg-status-green/5 border border-status-green/20 mb-16"
              >
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-full bg-status-green/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-8 h-8 text-status-green" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold mb-2 text-text-100" style={{ fontFamily: 'var(--font-geist)' }}>
                      All Systems Operational
                    </h1>
                    <p className="text-text-70 text-sm" style={{ fontFamily: 'var(--font-geist)' }}>
                      Everything is running smoothly. Last checked: 1 minute ago.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* System Grid */}
              <div className="space-y-4 mb-20">
                <h2 className="text-sm font-bold text-text-40 uppercase tracking-widest mb-6" style={{ fontFamily: 'var(--font-geist-mono)' }}>System Status</h2>
                {systems.map((s, i) => (
                  <motion.div
                    key={s.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center justify-between p-6 rounded-2xl bg-bg-surface-1 border border-border-subtle"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-2 h-2 rounded-full bg-status-green animate-pulse" />
                      <span className="font-medium text-text-100" style={{ fontFamily: 'var(--font-geist)' }}>{s.name}</span>
                    </div>
                    <div className="flex items-center gap-8">
                      <div className="hidden sm:block">
                        <p className="text-[10px] text-text-40 font-bold uppercase" style={{ fontFamily: 'var(--font-geist-mono)' }}>Uptime</p>
                        <p className="text-sm text-text-100 font-bold">{s.uptime}</p>
                      </div>
                      <span className="text-xs font-bold text-status-green bg-status-green/10 px-3 py-1 rounded-full uppercase">
                        {s.status}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Incident History */}
              <div>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-sm font-bold text-text-40 uppercase tracking-widest" style={{ fontFamily: 'var(--font-geist-mono)' }}>Incident History</h2>
                  <div className="flex items-center gap-2 text-text-40">
                    <Clock className="w-4 h-4" />
                    <span className="text-xs font-medium">Last 90 days</span>
                  </div>
                </div>
                
                <div className="space-y-6">
                  {incidents.map((inc) => (
                    <div key={inc.title} className="relative pl-8 border-l border-border-subtle">
                      <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-border-subtle" />
                      <p className="text-xs text-text-40 font-bold mb-1" style={{ fontFamily: 'var(--font-geist-mono)' }}>{inc.date}</p>
                      <h3 className="text-lg font-bold text-text-100 mb-2" style={{ fontFamily: 'var(--font-geist)' }}>{inc.title}</h3>
                      <p className="text-text-70 text-sm leading-relaxed mb-3" style={{ fontFamily: 'var(--font-geist)' }}>{inc.description}</p>
                      <span className="text-[10px] font-bold text-syntax-blue uppercase tracking-wider">{inc.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
