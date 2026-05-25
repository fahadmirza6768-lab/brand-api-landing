"use client";

import { motion } from "framer-motion";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { Globe, Search, Layout, Database } from "lucide-react";

import { Sidebar } from "../components/Sidebar";

const endpoints = [
  {
    method: "GET",
    path: "/v2/brands/{domain}",
    title: "Retrieve Brand Data",
    description: "Get full brand metadata including logos, colors, fonts, and firmographic info using a domain name.",
    icon: Globe,
  },
  {
    method: "GET",
    path: "/v2/search?q={query}",
    title: "Brand Search",
    description: "Search for brands by name or partial domain string. Returns autocomplete suggestions.",
    icon: Search,
  },
  {
    method: "GET",
    path: "/v2/brands/ticker/{symbol}",
    title: "Query by Ticker",
    description: "Retrieve brand information using stock market tickers (e.g., AAPL, TSLA).",
    icon: Layout,
  },
  {
    method: "POST",
    path: "/v2/webhooks",
    title: "Webhook Subscriptions",
    description: "Configure endpoints to receive real-time updates when a brand refreshes its assets.",
    icon: Database,
  },
];

export default function APIReference() {
  return (
    <div className="min-h-screen bg-bg-page text-text-100 antialiased">
      <Navigation />
      
      <main className="pt-32 pb-32">
        <div className="mx-auto max-w-[1160px] px-6">
          <div className="flex gap-16">
            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <div className="flex-1 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-12"
              >
                <h1 className="text-4xl font-bold mb-6" style={{ fontFamily: 'var(--font-geist)' }}>
                  API Reference
                </h1>
                <p className="text-text-70 leading-relaxed max-w-[700px]" style={{ fontFamily: 'var(--font-geist)' }}>
                  BrandApi is organized around REST. Our API has predictable resource-oriented URLs, accepts form-encoded request bodies, returns JSON-encoded responses, and uses standard HTTP response codes, authentication, and verbs.
                </p>
              </motion.div>

              {/* Endpoints Grid */}
              <div className="space-y-6">
                {endpoints.map((endpoint, i) => (
                  <motion.div
                    key={endpoint.path}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="group p-8 rounded-2xl bg-bg-surface-1 border border-border-subtle hover:border-border-interactive"
                  >
                    <div className="flex items-start gap-6">
                      <div className="w-12 h-12 rounded-xl bg-bg-surface-2 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <endpoint.icon className="w-6 h-6 text-text-100" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-[10px] font-bold px-1.5 py-0.5 bg-syntax-blue/20 text-syntax-blue rounded" style={{ fontFamily: 'var(--font-geist-mono)' }}>
                            {endpoint.method}
                          </span>
                          <code className="text-text-100 text-sm font-bold" style={{ fontFamily: 'var(--font-geist-mono)' }}>
                            {endpoint.path}
                          </code>
                        </div>
                        <h3 className="text-lg font-bold mb-2 text-text-100" style={{ fontFamily: 'var(--font-geist)' }}>
                          {endpoint.title}
                        </h3>
                        <p className="text-text-70 text-sm leading-relaxed" style={{ fontFamily: 'var(--font-geist)' }}>
                          {endpoint.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
