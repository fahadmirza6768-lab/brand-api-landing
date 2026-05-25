"use client";

import { motion } from "framer-motion";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { Sidebar } from "../components/Sidebar";
import { Calendar, Rocket, Bug, Zap, ArrowRight } from "lucide-react";

const changelogData = [
  {
    date: "May 15, 2026",
    version: "2.4.0",
    title: "Deep Website Metadata & Industry Tagging",
    type: "Feature",
    icon: Rocket,
    description: "Our core indexing engine now extracts deep metadata from brand websites, including industry classifications, employee count estimates, and verified social media handles.",
    changes: [
      "Added 120+ new industry categories for better brand segmentation.",
      "Improved social media verification logic for LinkedIn and X profiles.",
      "Real-time metadata updates now trigger webhook events.",
      "Enhanced firmographic data coverage for European startups."
    ]
  },
  {
    date: "April 28, 2026",
    version: "2.3.5",
    title: "Global Edge Network Expansion",
    type: "Improvement",
    icon: Zap,
    description: "We've deployed new edge nodes in Singapore and Sydney to provide sub-100ms latency for our Asia-Pacific customers.",
    changes: [
      "Average response time in APAC reduced by 40%.",
      "New caching strategy for Logo API assets at the edge.",
      "Improved load balancing across multi-cloud regions."
    ]
  },
  {
    date: "April 10, 2026",
    version: "2.3.2",
    title: "SVG Optimization Engine",
    type: "Improvement",
    icon: Zap,
    description: "Automated SVG cleanup and optimization is now live, reducing logo file sizes by an average of 25% without quality loss.",
    changes: [
      "Stripped unnecessary metadata from crawled SVGs.",
      "Fixed stroke-width issues in certain complex vector logos.",
      "Faster rendering for Logo API CDN links."
    ]
  },
  {
    date: "March 22, 2026",
    version: "2.3.0",
    title: "Python & Go SDKs (Beta)",
    type: "Feature",
    icon: Rocket,
    description: "Official libraries for Python and Go are now available in public beta, featuring full type safety and auto-retries.",
    changes: [
      "New `brandapi-python` package on PyPI.",
      "New `brandapi-go` module on GitHub.",
      "Updated documentation with language-specific examples."
    ]
  },
  {
    date: "March 05, 2026",
    version: "2.2.8",
    title: "Minor Bug Fixes & Stability",
    type: "Fix",
    icon: Bug,
    description: "Maintenance release focusing on API stability and resolving edge-case issues reported by the community.",
    changes: [
      "Fixed rate-limit header inconsistency in certain regions.",
      "Resolved a minor memory leak in the search autocomplete engine.",
      "Updated security headers for the Management Dashboard."
    ]
  }
];

export default function Changelog() {
  return (
    <div className="min-h-screen bg-bg-page text-text-100 antialiased">
      <Navigation />
      
      <main className="pt-32 pb-32">
        <div className="mx-auto max-w-[1160px] px-6">
          <div className="flex gap-16">
            <Sidebar />
            <div className="flex-1 max-w-[800px]">
              {/* Header */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-20"
              >
                <div className="flex items-center gap-2 text-accent-volt mb-4">
                  <Calendar className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-widest" style={{ fontFamily: 'var(--font-geist-mono)' }}>Timeline</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight" style={{ fontFamily: 'var(--font-geist)' }}>
                  Product Updates
                </h1>
                <p className="text-text-70 text-lg leading-relaxed" style={{ fontFamily: 'var(--font-geist)' }}>
                  New features, improvements, and fixes to the BrandApi platform.
                </p>
              </motion.div>
              {/* Changelog List */}
              <div className="space-y-24 relative">
                {/* Connecting Line */}
                <div className="absolute left-[19px] top-4 bottom-0 w-px bg-border-subtle" />
                {changelogData.map((item, i) => (
                  <motion.div
                    key={item.version}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="relative pl-12"
                  >
                    {/* Dot */}
                    <div className="absolute left-0 top-1.5 w-10 h-10 rounded-full bg-bg-surface-1 border border-border-subtle flex items-center justify-center z-10 group-hover:border-accent-volt transition-colors">
                      <item.icon className="w-4 h-4 text-accent-volt" />
                    </div>
                    <div className="space-y-6">
                      {/* Meta Info */}
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-xs font-bold text-text-100" style={{ fontFamily: 'var(--font-geist-mono)' }}>
                          {item.date}
                        </span>
                        <div className="w-1 h-1 rounded-full bg-text-40" />
                        <span className="text-xs font-bold text-text-40" style={{ fontFamily: 'var(--font-geist-mono)' }}>
                          v{item.version}
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                          item.type === 'Feature' ? 'bg-accent-volt/10 text-accent-volt' :
                          item.type === 'Fix' ? 'bg-status-red/10 text-status-red' :
                          'bg-syntax-blue/10 text-syntax-blue'
                        }`} style={{ fontFamily: 'var(--font-geist-mono)' }}>
                          {item.type}
                        </span>
                      </div>
                      {/* Content Card */}
                      <div className="group p-8 rounded-3xl bg-bg-surface-1 border border-border-subtle hover:border-border-interactive">
                        <h3 className="text-2xl font-bold mb-4 text-text-100 group-hover:text-accent-volt transition-colors" style={{ fontFamily: 'var(--font-geist)' }}>
                          {item.title}
                        </h3>
                        <p className="text-text-70 leading-relaxed mb-8" style={{ fontFamily: 'var(--font-geist)' }}>
                          {item.description}
                        </p>
                        {/* Bullet Points */}
                        <div className="space-y-3">
                          {item.changes.map((change, idx) => (
                            <div key={idx} className="flex items-start gap-3">
                              <ArrowRight className="w-3.5 h-3.5 text-accent-volt mt-1 shrink-0" />
                              <span className="text-sm text-text-70 leading-relaxed" style={{ fontFamily: 'var(--font-geist)' }}>
                                {change}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              {/* Bottom CTA */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mt-32 p-12 rounded-[40px] bg-bg-surface-1 border border-border-subtle text-center relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-accent-volt/5 blur-[80px]" />
                <div className="relative z-10">
                  <h4 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-geist)' }}>Want to stay updated?</h4>
                  <p className="text-text-70 mb-8" style={{ fontFamily: 'var(--font-geist)' }}>Join our developer newsletter to get product updates directly in your inbox.</p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <input
                      type="email" 
                      placeholder="Enter your email" 
                      className="px-6 py-3 rounded-xl bg-bg-page border border-border-subtle focus:border-accent-volt outline-none text-sm transition-[border-color,box-shadow] duration-150 sm:w-64"
                    />
                    <button className="px-6 py-3 bg-accent-volt text-bg-page rounded-xl font-bold text-sm hover:brightness-110 transition-colors duration-150">
                      Subscribe
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
