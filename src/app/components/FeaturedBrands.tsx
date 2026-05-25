"use client";

import { motion } from "motion/react";
import { ChevronRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useState } from "react";

const tabs = [
  "Featured", "Technology", "Arts and Entertainment", "Finance", 
  "Vehicles", "Travel and tourism", "Shopping"
];

const brands = [
  {
    name: "Apple",
    handle: "@apple.com",
    description: "Largest technology company.",
    logoColor: "bg-muted",
    bannerColor: "from-foreground/80 to-foreground"
  },
  {
    name: "Google",
    handle: "@google.com",
    description: "Our mission is to organize the world's information and make it universally accessible and useful.",
    logoColor: "bg-card",
    bannerColor: "from-blue-900 to-red-900"
  },
  {
    name: "Microsoft",
    handle: "@microsoft.com",
    description: "Microsoft is a software corporation that develops, manufactures, licenses, supports, and sells computer software.",
    logoColor: "bg-card",
    bannerColor: "from-blue-800 to-cyan-900"
  },
  {
    name: "Amazon",
    handle: "@amazon.com",
    description: "Amazon is an international e-commerce website for consumers, sellers, and content creators.",
    logoColor: "bg-[#FF9900]",
    bannerColor: "from-orange-900/50 to-foreground/80"
  },
  {
    name: "Meta (Facebook)",
    handle: "@meta.com",
    description: "Meta builds technologies that help people connect, find communities and grow businesses.",
    logoColor: "bg-blue-600",
    bannerColor: "from-blue-900 to-indigo-900"
  },
  {
    name: "Intel",
    handle: "@intel.com",
    description: "We create world-changing technology that improves the life of every person on the planet.",
    logoColor: "bg-[#0071C5]",
    bannerColor: "from-cyan-900 to-blue-900"
  },
  {
    name: "Samsung",
    handle: "@samsung.com",
    description: "Samsung Electronics is a South Korean multinational electronics company.",
    logoColor: "bg-foreground",
    bannerColor: "from-indigo-900 to-purple-900"
  }
];

export function FeaturedBrands() {
  const [activeTab, setActiveTab] = useState("Technology");

  return (
    <section className="py-[80px] sm:py-[140px] px-4 sm:px-6">
      <div className="max-w-[1160px] mx-auto bg-card/70 border border-border rounded-3xl p-6 sm:p-10">
        
        {/* Tabs */}
        <div className="flex items-center justify-between mb-10 overflow-hidden">
          <div className="flex overflow-x-auto no-scrollbar scrollbar-hide gap-2 sm:gap-6 pb-2 w-full pr-10 mask-fade-right">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeTab === tab 
                    ? "bg-primary text-primary-foreground" 
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="hidden sm:flex w-8 h-8 rounded-full border border-border-interactive items-center justify-center bg-bg-surface-2 text-text-70 flex-shrink-0 ml-4 cursor-pointer hover:bg-border-subtle transition-colors">
            <ChevronRight className="w-4 h-4" />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Add Brand Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-muted rounded-2xl p-6 flex flex-col justify-between relative group overflow-hidden border border-border hover:border-border-interactive transition-colors cursor-pointer min-h-[300px]"
          >
            <div className="flex justify-between items-start">
              <div className="text-4xl">👋</div>
              <div className="w-10 h-10 rounded-full bg-card border border-border-interactive flex items-center justify-center text-text-70 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors duration-150">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </div>
            
            <h3 className="text-text-100 text-[28px] font-bold leading-tight mt-auto z-10 relative">
              Add your brand<br />on BrandApi
            </h3>
            
            {/* Soft background gradient */}
            <div className="absolute inset-0 bg-gradient-to-tr from-accent-volt/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
          </motion.div>

          {/* Brand Cards */}
          {brands.map((brand, i) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card rounded-2xl border border-border overflow-hidden flex flex-col group hover:border-border-interactive transition-colors cursor-pointer"
            >
              {/* Banner */}
              <div className={`h-24 w-full bg-gradient-to-r ${brand.bannerColor} relative`} />
              
              <div className="p-5 pt-0 flex-1 flex flex-col">
                {/* Logo */}
                <div className={`w-14 h-14 rounded-full border-4 border-bg-page -mt-7 mb-3 flex items-center justify-center relative z-10 ${brand.logoColor} overflow-hidden shadow-lg`}>
                  <div className="text-bg-page font-bold text-xl mix-blend-difference">{brand.name[0]}</div>
                </div>
                
                {/* Info */}
                <div className="flex items-center gap-1.5 mb-1">
                  <h4 className="text-text-100 font-bold text-lg">{brand.name}</h4>
                  <CheckCircle2 className="w-4 h-4 text-blue-500" />
                </div>
                <p className="text-text-70 text-sm mb-4">{brand.handle}</p>
                <p className="text-text-70 text-sm line-clamp-3 mt-auto">
                  {brand.description}
                </p>
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}
