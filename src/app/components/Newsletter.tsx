"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 1500);
  };

  return (
    <section className="py-24 px-6 bg-bg-page relative overflow-hidden">
      {/* Decorative background blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1160px] mx-auto relative z-10">
        <div className="bg-card border border-border rounded-3xl p-8 md:p-16 text-center max-w-[800px] mx-auto overflow-hidden relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl md:text-4xl font-bold text-text-100 mb-4" style={{ fontFamily: 'var(--font-geist)' }}>
              Stay ahead with BrandApi updates
            </h2>
            <p className="text-text-70 mb-10 max-w-[500px] mx-auto text-sm md:text-base" style={{ fontFamily: 'var(--font-geist)' }}>
              Join 5,000+ developers getting the latest on brand data indexing, API features, and firmographic insights.
            </p>

            <form onSubmit={handleSubmit} className="relative max-w-[460px] mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <Input
                  type="email"
                  placeholder="Enter your work email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 bg-input-background border-border focus:border-ring transition-[border-color,box-shadow] duration-150 rounded-xl text-foreground"
                  disabled={status === "success"}
                  style={{ fontFamily: 'var(--font-geist)' }}
                />
                <Button 
                  type="submit" 
                  disabled={status !== "idle"}
                  className="h-12 px-8 bg-primary text-primary-foreground hover:brightness-110 rounded-xl font-bold transition-colors duration-150 shrink-0"
                >
                  {status === "loading" ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      Joining...
                    </span>
                  ) : status === "success" ? (
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" />
                      Joined!
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Subscribe
                      <Send className="w-4 h-4" />
                    </span>
                  )}
                </Button>
              </div>
            </form>

            <p className="text-[11px] text-text-40 mt-6" style={{ fontFamily: 'var(--font-geist-mono)' }}>
              Zero spam. Unsubscribe at any time.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}



