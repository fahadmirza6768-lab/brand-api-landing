"use client";

import { motion } from "motion/react";
import { Search, Command, ArrowRight, CheckCircle2 } from "lucide-react";

export function BrandDataPlatform() {
  return (
    <section className="py-[80px] sm:py-[140px] px-4 sm:px-6 relative overflow-hidden">
      <div className="max-w-[1160px] mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-text-100 mb-4 text-[32px] sm:text-[48px] md:text-[56px] font-bold"
            style={{ fontFamily: 'var(--font-geist)', letterSpacing: '-0.02em', lineHeight: 1.1 }}
          >
            The brand data platform
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-text-70 text-[18px] sm:text-[20px]"
          >
            Tap into the most complete library of brand logos, data, and assets.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12 ">
          {/* Card 1: Explore brands */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex min-h-[460px] flex-col overflow-hidden rounded-3xl border border-border-subtle bg-bg-surface-1 p-5 sm:min-h-[500px] sm:p-8"
          >
            <h3 className="mb-2 text-[24px] font-bold text-text-100 sm:text-[28px]">Explore brands</h3>
            <p className="text-text-70 mb-8">Search from millions of brand logos, colors, and assets.</p>

            <div className="relative z-10 w-full mb-6">
              <div className="flex items-center rounded-full border border-border-interactive bg-bg-surface-2 px-4 py-3">
                <Search className="w-5 h-5 text-text-70 mr-3" />
                <input 
                  type="text" 
                  placeholder="Type a brand name or URL to search" 
                  className="bg-transparent border-none outline-none text-text-100 w-full placeholder:text-text-70/50"
                  readOnly
                />
                <div className="ml-2 hidden items-center gap-1 rounded border border-border-interactive bg-bg-surface-1 px-2 py-1 text-xs text-text-70 sm:flex">
                  <Command className="w-3 h-3" />
                  <span>K</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 z-10 mb-10">
              {['Figma', 'Stripe', 'Reddit', 'Okta', 'Linktree'].map((brand, i) => (
                <div key={i} className="flex items-center gap-2 bg-bg-page border border-border-subtle rounded-full px-4 py-2 text-sm text-text-100">
                  <div className="w-4 h-4 rounded-full bg-accent-volt/20" />
                  {brand}
                  <CheckCircle2 className="w-4 h-4 text-syntax-blue" />
                </div>
              ))}
            </div>

            {/* Bottom Floating Cards */}
            <div className="absolute right-0 bottom-0 left-0 flex items-end justify-center gap-1 px-2 sm:gap-4 sm:px-6">
              {[
                { name: 'Phantom', color: 'bg-purple-500/20' },
                { name: 'Miro', color: 'bg-yellow-500/20' },
                { name: 'Google', color: 'bg-red-500/20' },
                { name: 'Claude', color: 'bg-orange-500/20' },
                { name: 'Notion', color: 'bg-muted-foreground/20' }
              ].map((card, i) => (
                <div 
                  key={i} 
                  className={`flex w-14 flex-col items-center justify-start rounded-t-2xl border border-b-0 border-border-interactive bg-bg-surface-2 p-2 transition-[height] duration-150 hover:h-24 sm:w-24 sm:p-4 sm:hover:h-28 ${i === 2 ? 'h-24 sm:h-28' : 'h-20 sm:h-24'}`}
                >
                  <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl mb-2 sm:mb-3 flex-shrink-0 ${card.color}`} />
                  <span className="max-w-full truncate text-[9px] font-medium text-text-100 sm:text-xs">{card.name}</span>
                </div>
              ))}
            </div>
            
            {/* Soft gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-bg-surface-1 via-transparent to-transparent z-0 pointer-events-none opacity-80" />
          </motion.div>

          {/* Card 2: Build with brand data */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative flex min-h-[500px] flex-col overflow-hidden rounded-3xl border border-border-subtle bg-bg-surface-1 p-5 sm:p-10"
          >
            <div className="flex justify-between items-start mb-2 relative z-20">
              <h3 className="w-2/3 text-[24px] font-bold text-text-100 sm:text-[28px]">Build with brand data</h3>
              <div className="w-10 h-10 rounded-full bg-bg-surface-2 border border-border-interactive flex items-center justify-center cursor-pointer hover:bg-border-subtle transition-colors">
                <ArrowRight className="w-5 h-5 text-text-70" />
              </div>
            </div>
            <p className="text-text-70 mb-8 relative z-20">Integrate brand data into your app with simple, reliable APIs.</p>

            <div className="flex-1 relative w-full h-full min-h-[300px] -mb-8 sm:-mb-10 mt-4">
              {/* Code snippet mock */}
              <div className="absolute top-0 bottom-0 left-0 z-10 w-[78%] overflow-hidden rounded-t-xl border border-b-0 border-border-subtle bg-bg-page p-4 font-mono text-[10px] leading-relaxed text-text-70 sm:w-[75%] sm:p-6 sm:text-[13px]">
                <div className="flex gap-4">
                  <div className="flex flex-col text-text-40 select-none">
                    {[...Array(15)].map((_, i) => <span key={i}>{i + 1}</span>)}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-text-100">{"{"}</span>
                    <span className="pl-4">"id": <span className="text-status-green">"idZA7HY8wk"</span>,</span>
                    <span className="pl-4">"name": <span className="text-status-green">"Attio"</span>,</span>
                    <span className="pl-4">"domain": <span className="text-status-green">"attio.com"</span>,</span>
                    <span className="pl-4">"claimed": <span className="text-accent-volt">true</span>,</span>
                    <span className="pl-4">"description": <span className="text-status-green">"Founded in..."</span>,</span>
                    <span className="pl-4">"links": [</span>
                    <span className="pl-8">{"{"}</span>
                    <span className="pl-12">"name": <span className="text-status-green">"youtube"</span>,</span>
                    <span className="pl-12">"url": <span className="text-status-green">"https://yo..."</span></span>
                    <span className="pl-8">{"}"}</span>
                    <span className="pl-4">]</span>
                    <span className="text-text-100">{"}"}</span>
                  </div>
                </div>
              </div>

              {/* Brand Profile Card Mock */}
              <div className="absolute right-0 top-8 bottom-0 z-20 w-[72%] overflow-hidden rounded-tl-2xl border border-b-0 border-border-interactive bg-bg-surface-2 p-4 shadow-2xl sm:w-[60%] sm:p-5">
                <div className="w-14 h-14 bg-bg-page rounded-full border border-border-subtle flex items-center justify-center mb-4 relative z-10">
                  <div className="w-8 h-8 rounded-full bg-accent-volt/20" />
                </div>
                <div className="flex items-center gap-2 mb-2 relative z-10">
                  <h4 className="text-text-100 font-bold text-lg">Attio</h4>
                  <CheckCircle2 className="w-4 h-4 text-syntax-blue" />
                </div>
                <p className="text-xs text-text-70 mb-4 line-clamp-3 relative z-10">
                  Founded in 2019, Attio is building a radically new type of CRM — built on real-time data, completely customizable and intuitively designed.
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs text-text-70 relative z-10">
                  <div className="flex items-center gap-2"><span className="w-3 h-3 bg-text-40 rounded-full" /> London, GB</div>
                  <div className="flex items-center gap-2"><span className="w-3 h-3 bg-text-40 rounded-full" /> 2019</div>
                  <div className="flex items-center gap-2"><span className="w-3 h-3 bg-text-40 rounded-full" /> Privately Held</div>
                  <div className="flex items-center gap-2"><span className="w-3 h-3 bg-text-40 rounded-full" /> 51-200</div>
                </div>
                
                {/* Decorative background grid */}
                <div className="absolute right-0 top-0 w-3/4 h-1/2 opacity-10 pointer-events-none"
                     style={{ backgroundImage: 'radial-gradient(circle at center, var(--text-100) 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
