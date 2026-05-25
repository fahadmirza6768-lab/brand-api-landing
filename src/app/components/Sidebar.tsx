"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DOCS_URL } from "@/lib/site";
import { 
  LayoutDashboard, 
  BookOpen, 
  Code2, 
  Cpu, 
  Activity, 
  ShieldCheck, 
  History,
  ChevronRight,
  Sparkles
} from "lucide-react";

const menuItems = [
  { group: "Product", items: [
    { label: "Overview", href: "/", icon: LayoutDashboard },
    { label: "About", href: "/about", icon: Sparkles },
    { label: "Blog", href: "/blog", icon: History },
  ]},
  { group: "Developer", items: [
    { label: "Documentation", href: DOCS_URL, icon: BookOpen },
    { label: "API Reference", href: "/reference", icon: Code2 },
    { label: "SDKs", href: "/sdks", icon: Cpu },
  ]},
  { group: "Operations", items: [
    { label: "Status", href: "/status", icon: Activity },
    { label: "Security", href: "/security", icon: ShieldCheck },
    { label: "Changelog", href: "/changelog", icon: History },
  ]},
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 flex-shrink-0 hidden lg:block">
      <div className="sticky top-24 max-h-[calc(100dvh-6rem)] space-y-8 overflow-y-auto pr-2">
        {menuItems.map((group) => (
          <div key={group.group}>
            <h4 className="text-[10px] uppercase font-bold text-text-40 tracking-[0.2em] mb-4 px-4">
              {group.group}
            </h4>
            <div className="space-y-1">
              {group.items.map((item) => {
                const isActive = pathname === item.href;
                const isExternal = item.href.startsWith("http");
                
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className={`group flex items-center justify-between px-4 py-2.5 rounded-xl ${
                      isActive 
                        ? "bg-accent-volt/10 text-accent-volt" 
                        : "text-text-70 hover:text-text-100 hover:bg-muted"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className={`w-4 h-4 transition-colors ${
                        isActive ? "text-accent-volt" : "text-text-40 group-hover:text-text-70"
                      }`} />
                      <span className="text-sm font-medium tracking-tight" style={{ fontFamily: 'var(--font-geist)' }}>
                        {item.label}
                      </span>
                    </div>
                    {isActive && (
                      <motion.div
                        layoutId="sidebar-active"
                        className="w-1 h-4 bg-accent-volt rounded-full"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    {!isActive && isExternal && (
                      <ChevronRight className="w-3 h-3 text-text-40 opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}

        {/* Pro Badge Card */}
        <div className="mt-8 p-4 rounded-2xl bg-gradient-to-br from-accent-volt/10 to-transparent border border-accent-volt/20">
          <p className="text-xs font-bold text-text-100 mb-1" style={{ fontFamily: 'var(--font-geist)' }}>Pro Plan</p>
          <p className="text-[10px] text-text-70 mb-3" style={{ fontFamily: 'var(--font-geist)' }}>Get 10,000 API calls & more.</p>
          <button
            type="button"
            className="w-full py-2 bg-primary text-primary-foreground text-[10px] font-bold rounded-lg hover:brightness-110 transition-colors duration-150"
          >
            Upgrade Now
          </button>
        </div>
      </div>
    </div>
  );
}
