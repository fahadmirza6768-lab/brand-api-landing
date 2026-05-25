"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { 
  Code2, 
  Github, 
  Copy, 
  Check, 
  Package, 
  ShieldCheck, 
  Zap,
  ArrowRight,
  Workflow,
} from "lucide-react";

const sdks = [
  {
    name: "Node.js",
    lang: "TypeScript & JavaScript",
    version: "2.4.0",
    pkg: "npm install @brandapi/sdk",
    docs: "http://localhost:3300/sdks/node",
    github: "https://github.com/brandapi/node-sdk",
    color: "#635BFF"
  },
  {
    name: "Python",
    lang: "Python 3.8+",
    version: "1.8.2",
    pkg: "pip install brandapi",
    docs: "http://localhost:3300/sdks/python",
    github: "https://github.com/brandapi/python-sdk",
    color: "#3776AB"
  },
  {
    name: "Go",
    lang: "Go 1.18+",
    version: "1.1.0",
    pkg: "go get github.com/brandapi/go-sdk",
    docs: "http://localhost:3300/sdks/go",
    github: "https://github.com/brandapi/go-sdk",
    color: "#00ADD8"
  },
  {
    name: "Ruby",
    lang: "Ruby 3.0+",
    version: "1.0.4",
    pkg: "gem install brandapi",
    docs: "http://localhost:3300/sdks/ruby",
    github: "https://github.com/brandapi/ruby-sdk",
    color: "#CC342D"
  }
];

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button onClick={handleCopy} className="p-2 hover:bg-muted rounded-lg transition-colors duration-150 group">
      {copied ? <Check className="w-4 h-4 text-primary" /> : <Copy className="w-4 h-4 text-muted-foreground group-hover:text-foreground" />}
    </button>
  );
}

export default function SDKsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary">
      <Navigation />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border pb-16 pt-28 sm:pb-24 sm:pt-40">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black tracking-widest uppercase mb-8">
                <Code2 className="w-4 h-4" />
                Developer Experience
              </div>
              <h1 className="mb-6 text-4xl font-black leading-none tracking-tight sm:mb-8 sm:text-6xl md:text-8xl" style={{ fontFamily: 'var(--font-geist)' }}>
                Libraries for <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground via-foreground to-muted-foreground">every stack.</span>
              </h1>
              <p className="mb-10 text-base leading-relaxed text-muted-foreground sm:mb-12 sm:text-xl">
                Integrate Brand API in minutes. Official libraries with native types, automatic retries, and world-class performance.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sdks.map((sdk, i) => (
              <motion.div
                key={sdk.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-6 hover:border-border-interactive sm:min-h-[440px] sm:rounded-[40px] sm:p-10"
              >
                <div className="absolute top-0 right-0 p-10 opacity-[0.02] group-hover:scale-110 transition-transform duration-150">
                  <Package className="w-64 h-64" />
                </div>
                
                <div className="relative z-10">
                  <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex min-w-0 items-center gap-4 sm:gap-5">
                      <div className="w-14 h-14 rounded-2xl bg-muted border border-border flex items-center justify-center text-xl font-black group-hover:scale-110 transition-transform duration-150">
                        {sdk.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="mb-1 text-2xl font-bold sm:text-3xl">{sdk.name}</h3>
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{sdk.lang}</p>
                      </div>
                    </div>
                    <div className="px-3 py-1 rounded-lg bg-muted border border-border text-[10px] font-mono text-muted-foreground">
                      {sdk.version}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest mb-3 block">Installation</label>
                      <div className="flex items-center justify-between bg-background border border-border rounded-2xl p-4 font-mono text-sm text-muted-foreground group-hover:border-border-interactive transition-colors">
                        <span className="overflow-hidden text-ellipsis whitespace-nowrap">{sdk.pkg}</span>
                        <CopyButton text={sdk.pkg} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 mt-8 flex gap-4">
                  <a 
                    href={sdk.docs}
                    className="flex-1 h-14 bg-primary text-primary-foreground rounded-2xl font-black text-sm flex items-center justify-center gap-2 hover:brightness-110 transition-colors duration-150"
                  >
                    View Docs
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a 
                    href={sdk.github}
                    target="_blank"
                    className="w-14 h-14 bg-muted border border-border rounded-2xl flex items-center justify-center hover:bg-accent transition-colors duration-150"
                  >
                    <Github className="w-6 h-6" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t border-border bg-muted/30 py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
           <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-16">
              {[
                { title: "Type Safety", icon: ShieldCheck, desc: "Native TypeScript and Python types for every response. No more runtime surprises." },
                { title: "Smart Caching", icon: Zap, desc: "Multi-layer caching built directly into the client. Lightning fast repeated lookups." },
                { title: "Automatic Retries", icon: Workflow, desc: "Configurable exponential backoff ensures your integration stays resilient." }
              ].map((f) => (
                <div key={f.title}>
                  <div className="w-12 h-12 rounded-2xl bg-card flex items-center justify-center text-primary mb-8">
                    <f.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">{f.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Request Section */}
      <section className="py-20 sm:py-32">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-10 rounded-2xl border border-border bg-card p-6 sm:gap-12 sm:p-12 md:flex-row md:p-20 lg:rounded-[48px]">
            <div className="max-w-md">
              <h2 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">Need a different <br />language?</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Our REST API is simple enough to use without an SDK. Or, request a official library for your stack.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
                 <button className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-bold text-sm">Request SDK</button>
                 <button className="px-6 py-3 bg-muted border border-border rounded-xl font-bold text-sm hover:bg-accent transition-colors">View REST Docs</button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 opacity-20 grayscale sm:gap-6">
               {/* Placeholders for future languages */}
               <div className="h-16 w-16 rounded-2xl bg-muted sm:h-20 sm:w-20" />
               <div className="h-16 w-16 rounded-2xl bg-muted sm:h-20 sm:w-20" />
               <div className="h-16 w-16 rounded-2xl bg-muted sm:h-20 sm:w-20" />
               <div className="h-16 w-16 rounded-2xl bg-muted sm:h-20 sm:w-20" />
               <div className="h-16 w-16 rounded-2xl bg-muted sm:h-20 sm:w-20" />
               <div className="h-16 w-16 rounded-2xl bg-muted sm:h-20 sm:w-20" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
