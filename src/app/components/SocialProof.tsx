"use client";

import { motion } from "motion/react";
import { 
  ShieldCheck, 
  Globe, 
  Zap, 
  Activity, 
  Database,
  Cpu,
  Layers,
  Sparkles
} from "lucide-react";

const companies = [
  { name: 'Crunchbase', icon: Globe },
  { name: 'Typeform', icon: Activity },
  { name: 'Pitch', icon: Zap },
  { name: 'Yodlee', icon: Database },
  { name: 'LottieFiles', icon: Sparkles },
  { name: 'Linear', icon: Cpu },
  { name: 'Stripe', icon: Layers },
  { name: 'Vercel', icon: ShieldCheck }
];

export function SocialProof() {
  return (
    <section className="bg-background py-12 border-y border-border relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-10 pointer-events-none" />
      
      <div className="max-w-[1240px] mx-auto px-6 mb-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-accent-volt animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-text-40">Trusted by Global Infrastructure</span>
        </div>
        <div className="hidden md:block text-[10px] font-black uppercase tracking-[0.2em] text-text-40">44M+ Brands Indexed</div>
      </div>

      <div className="relative flex overflow-hidden">
        <motion.div 
          className="flex whitespace-nowrap gap-12 sm:gap-24"
          animate={{ x: [0, -1000] }}
          transition={{ 
            duration: 30, 
            repeat: Infinity, 
            ease: "linear" 
          }}
        >
          {[...companies, ...companies].map((company, i) => (
            <div
              key={i}
              className="flex items-center gap-3 group cursor-default"
            >
              <div className="w-10 h-10 rounded-xl bg-muted/70 border border-border flex items-center justify-center text-text-40 group-hover:text-accent-volt group-hover:bg-accent/60 group-hover:border-accent-volt/20 transition-colors duration-150">
                <company.icon className="w-5 h-5" />
              </div>
              <span className="text-sm font-black tracking-tight text-text-40 group-hover:text-text-100 transition-colors duration-150">
                {company.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
