"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { 
  Search, 
  Copy, 
  Check, 
  Globe, 
  Palette, 
  Type, 
  Info, 
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Activity,
} from "lucide-react";

const tabs = [
  { id: 'Logos', icon: Globe },
  { id: 'Colors', icon: Palette },
  { id: 'Fonts', icon: Type },
  { id: 'Metadata', icon: Info }
];

const codeLanguages = ['JSON', 'cURL', 'JavaScript', 'Python'];
const suggestions = ['stripe.com', 'apple.com', 'linear.app', 'openai.com', 'tesla.com'];

const mockData: Record<string, any> = {
  'stripe.com': {
    name: 'Stripe',
    description: 'Financial infrastructure for the internet. Millions of companies of all sizes use Stripe to accept payments and manage their businesses.',
    industry: 'FinTech / SaaS',
    employees: '7,000+',
    valuation: '$50B+',
    founded: '2010',
    hq: 'South San Francisco, CA',
    colors: ['#635BFF', '#0A2540', '#00D4FF', '#86EFAC'],
    fonts: ['Camphor Pro', 'Open Sans'],
    socials: { x: '@stripe', linkedin: 'stripe' }
  },
  'apple.com': {
    name: 'Apple',
    description: 'A global leader in consumer electronics, software, and online services.',
    industry: 'Consumer Electronics',
    employees: '164,000+',
    valuation: '$3T+',
    founded: '1976',
    hq: 'Cupertino, CA',
    colors: ['#000000', '#555555', '#A2AAAD', '#F5F5F7'],
    fonts: ['SF Pro', 'SF Mono'],
    socials: { x: '@apple', linkedin: 'apple' }
  },
  'linear.app': {
    name: 'Linear',
    description: 'The issue tracking tool you actually like using. Built for high-performance teams.',
    industry: 'Software / Productivity',
    employees: '100+',
    valuation: 'Private',
    founded: '2019',
    hq: 'San Francisco, CA',
    colors: ['#5E6AD2', '#FFFFFF', '#0A0A0A', '#1A1A1A'],
    fonts: ['Inter', 'Aeonik'],
    socials: { x: '@linear', linkedin: 'linear' }
  }
};

function CopyButton({ text, onCopy }: { text: string, onCopy: (t: string) => void }) {
  const [copied, setCopied] = useState(false);
  return (
    <button 
      onClick={() => { setCopied(true); onCopy(text); setTimeout(() => setCopied(false), 2000); }}
      className="p-2 hover:bg-muted rounded-lg transition-colors duration-150"
    >
      {copied ? <Check className="w-4 h-4 text-accent-volt" /> : <Copy className="w-4 h-4 text-text-40" />}
    </button>
  );
}

export function LiveDemo() {
  const [activeTab, setActiveTab] = useState('Logos');
  const [activeLang, setActiveLang] = useState('JSON');
  const [domain, setDomain] = useState('stripe.com');
  const [isLoading, setIsLoading] = useState(false);
  const [currentData, setCurrentData] = useState(mockData['stripe.com']);

  const handleFetch = () => {
    setIsLoading(true);
    setTimeout(() => {
      setCurrentData(mockData[domain] || mockData['stripe.com']);
      setIsLoading(false);
    }, 1200);
  };

  const getCodeSnippet = () => {
    const d = domain;
    if (activeLang === 'cURL') return `curl -X GET "https://api.brandapi.io/v2/brands/${d}" \\\n  -H "Authorization: Bearer YOUR_API_KEY"`;
    if (activeLang === 'JavaScript') return `const res = await fetch("https://api.brandapi.io/v2/brands/${d}", {\n  headers: { "Authorization": "Bearer YOUR_API_KEY" }\n});\nconst data = await res.json();`;
    if (activeLang === 'Python') return `import requests\n\nurl = "https://api.brandapi.io/v2/brands/${d}"\nheaders = {"Authorization": "Bearer YOUR_API_KEY"}\n\nres = requests.get(url, headers=headers)\nprint(res.json())`;
    return JSON.stringify(currentData, null, 2);
  };

  return (
    <section className="relative overflow-hidden bg-background py-20 sm:py-32">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="mb-14 text-center sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-volt/5 border border-accent-volt/10 text-accent-volt text-[10px] font-black uppercase tracking-[0.2em] mb-8">
              <Activity className="w-3.5 h-3.5" />
              Real-time Intelligence
            </div>
            <h2 className="mb-8 text-3xl font-black tracking-tight sm:text-5xl md:text-7xl" style={{ fontFamily: 'var(--font-geist)' }}>
              Get full website <br />data in <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground to-muted-foreground">one call.</span>
            </h2>
          </motion.div>

          <div className="max-w-[700px] mx-auto relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-syntax-blue/20 rounded-2xl blur opacity-25 group-focus-within:opacity-100 transition-opacity duration-150" />
            <div className="relative flex flex-col gap-3 overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-2xl shadow-shadow-color/20 sm:flex-row sm:items-center sm:gap-0">
              <Search className="absolute left-5 top-6 h-5 w-5 text-text-40 sm:top-1/2 sm:-translate-y-1/2" />
              <input
                type="text"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleFetch()}
                className="h-14 w-full bg-transparent pl-12 pr-4 font-mono text-text-100 focus:outline-none sm:h-16 sm:pl-14 sm:pr-32"
                placeholder="Enter domain (e.g. stripe.com)"
              />
              <button 
                onClick={handleFetch}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-black text-primary-foreground transition-colors duration-150 hover:brightness-110 sm:absolute sm:right-2 sm:w-auto"
              >
                {isLoading ? "Fetching..." : "Fetch"}
                {!isLoading && <ChevronRight className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {suggestions.map(s => (
              <button 
                key={s} 
                onClick={() => { setDomain(s); }}
                className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-colors duration-150 ${domain === s ? 'bg-primary/10 border-primary/20 text-primary' : 'bg-muted/70 border-border text-muted-foreground hover:border-border-interactive hover:text-foreground'}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 bg-accent-volt/5 blur-[100px] rounded-[64px]" />
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-shadow-color/20 sm:rounded-[48px]">
            
            {/* Tab Bar */}
            <div className="flex items-center justify-between overflow-x-auto border-b border-border px-5 pt-6 pb-0 sm:px-8 sm:pt-8">
              <div className="flex gap-5 sm:gap-8">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`pb-6 text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-colors duration-150 relative ${activeTab === tab.id ? 'text-accent-volt' : 'text-text-40 hover:text-text-70'}`}
                  >
                    <tab.icon className="w-4 h-4" />
                    {tab.id}
                    {activeTab === tab.id && (
                      <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-1 bg-accent-volt rounded-t-full" />
                    )}
                  </button>
                ))}
              </div>
              <div className="hidden md:flex items-center gap-2 pb-6 px-4 py-1.5 rounded-xl bg-muted/70 border border-border text-[10px] font-mono text-muted-foreground mb-6">
                <span className="w-2 h-2 rounded-full bg-status-green animate-pulse" />
                API V2.4 ONLINE
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Data Visualization */}
              <div className="min-h-[auto] border-r border-border p-5 sm:p-10 md:min-h-[500px] md:p-16">
                <AnimatePresence mode="wait">
                  {isLoading ? (
                    <motion.div 
                      key="loading"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      className="space-y-12 animate-pulse"
                    >
                      <div className="flex items-center gap-6">
                        <div className="w-20 h-20 bg-muted rounded-3xl" />
                        <div className="space-y-3">
                          <div className="w-32 h-6 bg-muted rounded-lg" />
                          <div className="w-24 h-4 bg-muted rounded-lg" />
                        </div>
                      </div>
                      <div className="space-y-6">
                        <div className="w-full h-32 bg-muted rounded-3xl" />
                        <div className="w-3/4 h-32 bg-muted rounded-3xl" />
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={currentData.name + activeTab}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-12"
                    >
                      {/* Header */}
                      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
                        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl border border-border bg-muted/70 text-3xl font-black shadow-inner sm:h-24 sm:w-24 sm:rounded-[32px] sm:text-4xl">
                          {currentData.name.charAt(0)}
                        </div>
                        <div>
                          <h3 className="mb-2 text-3xl font-black tracking-tight sm:text-4xl">{currentData.name}</h3>
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="text-text-40 font-mono text-xs">{domain}</span>
                            <span className="px-2 py-0.5 rounded bg-muted text-[10px] text-muted-foreground font-black border border-border">PROIFIED</span>
                          </div>
                        </div>
                      </div>

                      {/* Content Switching */}
                      {activeTab === 'Logos' && (
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div className="bg-muted/70 border border-border rounded-3xl p-6 flex flex-col items-center justify-center group hover:bg-muted">
                             <div className="w-16 h-16 bg-card rounded-xl mb-4 shadow-xl flex items-center justify-center">
                               <div className="w-8 h-8 rounded-full bg-accent-volt/20 border border-accent-volt/20" />
                             </div>
                             <span className="text-[9px] font-black text-text-40 uppercase tracking-widest mb-1">Symbol</span>
                             <span className="text-[8px] text-accent-volt font-mono">SVG • PNG</span>
                          </div>
                          <div className="bg-muted/70 border border-border rounded-3xl p-6 flex flex-col items-center justify-center group hover:bg-muted">
                             <div className="w-32 h-16 bg-card rounded-xl mb-4 shadow-xl flex items-center justify-center">
                               <div className="w-20 h-4 rounded-full bg-muted" />
                             </div>
                             <span className="text-[9px] font-black text-text-40 uppercase tracking-widest mb-1">Wordmark</span>
                             <span className="text-[8px] text-accent-volt font-mono">SVG</span>
                          </div>
                          <div className="bg-muted/70 border border-border rounded-3xl p-6 flex flex-col items-center justify-center group hover:bg-muted">
                             <div className="w-32 h-16 bg-card rounded-xl mb-4 shadow-xl flex items-center justify-center gap-2">
                               <div className="w-4 h-4 rounded-full bg-accent-volt/20" />
                               <div className="w-16 h-3 rounded-full bg-muted" />
                             </div>
                             <span className="text-[9px] font-black text-text-40 uppercase tracking-widest mb-1">Standard Full</span>
                             <span className="text-[8px] text-accent-volt font-mono">SVG • PNG • JPG</span>
                          </div>
                          <div className="bg-background border border-border rounded-3xl p-6 flex flex-col items-center justify-center group hover:shadow-2xl">
                             <div className="w-32 h-16 bg-muted rounded-xl mb-4 shadow-xl flex items-center justify-center gap-2">
                               <div className="w-4 h-4 rounded-full bg-muted-foreground/30" />
                               <div className="w-16 h-3 rounded-full bg-muted-foreground/20" />
                             </div>
                             <span className="text-[9px] font-black text-muted-foreground uppercase tracking-widest mb-1">Inverted Full</span>
                             <span className="text-[8px] text-syntax-blue font-mono">SVG • PNG</span>
                          </div>
                        </div>
                      )}

                      {activeTab === 'Colors' && (
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          {currentData.colors.map((c: string) => (
                            <div key={c} className="group relative bg-muted/50 border border-border rounded-2xl p-4 flex items-center gap-4 hover:bg-muted">
                              <div className="w-12 h-12 rounded-xl shadow-lg border border-border" style={{ backgroundColor: c }} />
                              <div>
                                <div className="text-xs font-black font-mono">{c}</div>
                                <div className="text-[10px] text-text-40 font-black uppercase tracking-widest">Brand Primary</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {activeTab === 'Fonts' && (
                        <div className="space-y-6">
                          {currentData.fonts.map((f: string, i: number) => (
                            <div key={f} className="p-8 bg-muted/50 border border-border rounded-3xl relative overflow-hidden group">
                              <div className="absolute top-0 right-0 p-8 opacity-[0.02] group-hover:scale-110 transition-transform">
                                <Type className="w-32 h-32" />
                              </div>
                              <h4 className="text-3xl mb-4 font-medium" style={{ fontFamily: 'var(--font-geist)' }}>{f}</h4>
                              <p className="text-text-40 text-xs font-black uppercase tracking-widest">{i === 0 ? 'Primary Interface' : 'Secondary System'}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {activeTab === 'Metadata' && (
                        <div className="grid grid-cols-1 gap-6">
                           <div className="p-8 bg-muted/50 border border-border rounded-3xl">
                              <label className="text-[10px] font-black text-accent-volt uppercase tracking-widest mb-4 block">Abstract</label>
                              <p className="text-text-70 text-lg leading-relaxed">{currentData.description}</p>
                           </div>
                           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
                              <div className="p-6 bg-muted/50 border border-border rounded-3xl">
                                <label className="text-[10px] font-black text-text-40 uppercase tracking-widest mb-2 block">Industry</label>
                                <div className="font-bold">{currentData.industry}</div>
                              </div>
                              <div className="p-6 bg-muted/50 border border-border rounded-3xl">
                                <label className="text-[10px] font-black text-text-40 uppercase tracking-widest mb-2 block">Valuation</label>
                                <div className="font-bold text-accent-volt">{currentData.valuation}</div>
                              </div>
                           </div>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Code IDE */}
              <div className="flex flex-col justify-between bg-muted/50 p-5 sm:p-10 md:p-16">
                <div>
                  <div className="mb-8 flex items-center justify-between gap-4">
                    <div className="flex gap-4 overflow-x-auto pb-1">
                      {codeLanguages.map(lang => (
                        <button
                          key={lang}
                          onClick={() => setActiveLang(lang)}
                          className={`text-[10px] font-black uppercase tracking-widest transition-colors duration-150 ${activeLang === lang ? 'text-accent-volt' : 'text-text-40 hover:text-text-70'}`}
                        >
                          {lang}
                        </button>
                      ))}
                    </div>
                    <div className="flex gap-2">
                       <div className="w-3 h-3 rounded-full bg-red-500/20" />
                       <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                       <div className="w-3 h-3 rounded-full bg-green-500/20" />
                    </div>
                  </div>
                  
                  <div className="relative group">
                    <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <CopyButton text={getCodeSnippet()} onCopy={() => {}} />
                    </div>
                    <div className="min-h-[320px] overflow-x-auto rounded-2xl border border-border bg-bg-page p-4 font-mono text-[12px] leading-relaxed text-text-70 sm:min-h-[400px] sm:rounded-3xl sm:p-8 sm:text-[13px]">
                      {isLoading ? (
                        <div className="space-y-4 animate-pulse">
                          <div className="w-full h-4 bg-muted rounded" />
                          <div className="w-4/5 h-4 bg-muted rounded" />
                          <div className="w-2/3 h-4 bg-muted rounded" />
                          <div className="w-full h-4 bg-muted rounded" />
                        </div>
                      ) : (
                        <pre className="custom-scrollbar">
                          {getCodeSnippet().split('\n').map((line, i) => (
                            <div key={i} className="table-row">
                              <span className="table-cell pr-6 text-text-40 text-right select-none">{i + 1}</span>
                              <span className="table-cell">{line}</span>
                            </div>
                          ))}
                        </pre>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-border bg-card/70 p-5 sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-accent-volt/10 flex items-center justify-center text-accent-volt">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-black">Verified Source</div>
                      <div className="text-[10px] text-text-40">Primary API Endpoint</div>
                    </div>
                  </div>
                  <button className="text-[10px] font-black uppercase tracking-widest text-accent-volt hover:underline flex items-center gap-1">
                    API Reference <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
