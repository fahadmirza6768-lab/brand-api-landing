"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { DASHBOARD_URL, DOCS_URL } from "@/lib/site";

const jsonResponse = `{
  "name": "Stripe",
  "domain": "stripe.com",
  "logos": [
    { "type": "logo", "theme": "dark", 
      "formats": [{ "src": "...", "format": "svg" }] },
    { "type": "logo", "theme": "light",
      "formats": [{ "src": "...", "format": "svg" }] }
  ],
  "colors": [
    { "hex": "#635BFF", "type": "brand", "brightness": 128 },
    { "hex": "#0A2540", "type": "dark" }
  ],
  "fonts": ["Camphor", "Open Sans"],
  "claimed": true
}`;

const codeTokenPattern = /"[^"]+"|\b\d+\b|\btrue\b|\bfalse\b/g;

function renderHighlightedLine(line: string, lineIndex: number) {
  const parts: ReactNode[] = [];
  let lastIndex = 0;

  for (const match of line.matchAll(codeTokenPattern)) {
    const token = match[0];
    const index = match.index ?? 0;
    const nextVisibleCharacter = line
      .slice(index + token.length)
      .trimStart()
      .charAt(0);

    if (index > lastIndex) {
      parts.push(line.slice(lastIndex, index));
    }

    const className =
      token.startsWith('"') && nextVisibleCharacter === ":"
        ? "text-syntax-blue"
        : token.startsWith('"')
          ? "text-syntax-string"
          : "text-accent-volt";

    parts.push(
      <span key={`${lineIndex}-${index}`} className={className}>
        {token}
      </span>
    );
    lastIndex = index + token.length;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }

  return parts;
}

export function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const displayedCode = jsonResponse.slice(0, currentIndex);

  useEffect(() => {
    if (currentIndex >= jsonResponse.length) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setCurrentIndex((index) => index + 1);
    }, 15);

    return () => window.clearTimeout(timeout);
  }, [currentIndex]);

  return (
    <section className="relative flex min-h-[auto] items-center overflow-hidden px-4 py-24 sm:px-6 sm:py-28 lg:min-h-screen lg:py-20">
      {/* Subtle volt radial gradient - barely visible */}
      <div
        className="absolute inset-0 opacity-100 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, color-mix(in srgb, var(--primary) 8%, transparent) 0%, transparent 50%)",
        }}
      />

      <div className="max-w-[1160px] mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column - Text - 55% width */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Top label */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-bg-surface-1 border border-border-subtle rounded-full mb-8">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-volt" />
              <span
                style={{
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "11px",
                  fontWeight: 500,
                  letterSpacing: "0.12em",
                }}
                className="text-text-70 uppercase"
              >
                API
              </span>
            </div>
            
            <h1 style={{ 
              fontFamily: 'var(--font-geist)', 
              fontWeight: 600, 
              lineHeight: 1.08,
              letterSpacing: '-0.02em'
            }} className="text-text-100 mb-4 sm:mb-6 text-[34px] sm:text-[52px] md:text-[64px] lg:text-[72px]">
              Complete website data.<br />One request.
            </h1>

            <p
              style={{
                fontFamily: "var(--font-geist)",
                lineHeight: 1.7,
                maxWidth: "480px",
              }}
              className="text-text-70 mb-6 sm:mb-8 text-[14px] sm:text-[16px]"
            >
              Full website data, logos, colors, fonts, and company metadata for 44M+ brands. A
              single API call replaces weeks of manual research.
            </p>

            <div className="flex flex-wrap gap-3 sm:gap-4 mb-8 sm:mb-12">
              <a
                href={DASHBOARD_URL}
                className="px-5 sm:px-6 h-10 sm:h-11 bg-primary text-primary-foreground rounded-md hover:brightness-110 transition-transform duration-150 hover:scale-[1.01] flex items-center gap-2"
                style={{ fontFamily: "var(--font-geist-mono)", fontSize: "13px", fontWeight: 500 }}
              >
                Get API Key
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={DOCS_URL}
                className="px-5 sm:px-6 h-10 sm:h-11 border border-border-subtle text-text-100 rounded-md hover:border-border-interactive transition-colors duration-150 flex items-center justify-center"
                style={{ fontFamily: "var(--font-geist-mono)", fontSize: "13px" }}
              >
                View Docs
              </a>
            </div>

            {/* Stats */}
            <div
              className="flex items-center gap-3 sm:gap-4 flex-wrap"
              style={{ fontFamily: "var(--font-geist-mono)", fontSize: "12px" }}
            >
              <span className="text-text-100">1B+</span>
              <span className="text-text-40">calls processed</span>
              <span className="text-text-40 hidden sm:inline">·</span>
              <span className="text-text-100">44M+</span>
              <span className="text-text-40">brands</span>
              <span className="text-text-40 hidden sm:inline">·</span>
              <span className="text-text-100">99.9%</span>
              <span className="text-text-40">uptime</span>
            </div>
          </motion.div>

          {/* Right Column - Terminal - 45% width */}
          <motion.div
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Background Logo Cloud - Extra Visual Polish */}
            <div className="absolute -inset-10 z-0 pointer-events-none opacity-20 hidden md:block">
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 right-10 w-12 h-12 rounded-xl bg-muted/70 blur-[1px] border border-border"
              />
              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-10 left-0 w-16 h-16 rounded-2xl bg-accent-volt/5 blur-[2px] border border-accent-volt/10"
              />
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute top-1/2 -left-12 w-10 h-10 rounded-lg bg-muted/50 blur-[1px] border border-border"
              />
            </div>

            <div className="relative z-10 max-w-full rounded-lg border border-border bg-card p-4 text-card-foreground shadow-2xl shadow-shadow-color/20 sm:p-6">
              {/* Response time badge */}
              <div
                className="absolute top-4 right-4 px-2 py-1 bg-accent-volt/10 border border-accent-volt/20 rounded text-accent-volt"
                style={{ fontFamily: "var(--font-geist-mono)", fontSize: "11px", fontWeight: 500 }}
              >
                ↵ 94ms
              </div>
              
              <pre className="overflow-x-auto mt-6"
                   style={{ fontFamily: 'var(--font-geist-mono)', fontSize: 'clamp(10px, 2.8vw, 12px)', lineHeight: 1.6 }}>
                <code className="text-text-70">
                  {displayedCode.split("\n").map((line, i) => (
                    <div key={i}>{renderHighlightedLine(line, i)}</div>
                  ))}
                  {currentIndex < jsonResponse.length && (
                    <span className="inline-block w-1.5 h-4 bg-accent-volt animate-pulse ml-1" />
                  )}
                </code>
              </pre>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
