import Link from "next/link";
import Image from "next/image";
import { Github } from "lucide-react";
import { DOCS_URL } from "@/lib/site";

const footerLinks = {
  Product: [
    { label: "Brand API", href: "/brand-api" },
    { label: "Logo API", href: "/logo-api" },
    { label: "Pricing", href: "/pricing" },
  ],
  Developers: [
    { label: "Documentation", href: DOCS_URL },
    { label: "API Reference", href: "/reference" },
    { label: "SDKs", href: "/sdks" },
    { label: "Status", href: "/status" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Brandfetch Alternative", href: "/brandfetch-alternative" },
    { label: "Changelog", href: "/changelog" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Security", href: "/security" },
  ],
};

function GmailIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path fill="#EA4335" d="M3.5 6.75 12 13.13l8.5-6.38v10.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25V6.75Z" />
      <path fill="#FBBC04" d="M3.5 6.75v10.5c0 .69.56 1.25 1.25 1.25H7V9.38L3.5 6.75Z" />
      <path fill="#34A853" d="M17 9.38v9.12h2.25c.69 0 1.25-.56 1.25-1.25V6.75L17 9.38Z" />
      <path fill="#C5221F" d="M3.5 6.75c0-.97 1.1-1.53 1.89-.96L12 10.75l6.61-4.96c.79-.57 1.89-.01 1.89.96L12 13.13 3.5 6.75Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border-subtle">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
        {/* Top: Logo + Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Image src="/logo.png" alt="BrandApi" width={24} height={24} className="rounded-md" />
              <span
                style={{ fontFamily: 'var(--font-geist)', fontSize: '14px', fontWeight: 600 }}
                className="text-text-100"
              >
                BrandApi
              </span>
            </Link>
            <p
              className="text-text-40"
              style={{ fontFamily: 'var(--font-geist)', fontSize: '13px', lineHeight: 1.6 }}
            >
              The most accurate brand data API for developers.
            </p>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 
                style={{ fontFamily: 'var(--font-geist)', fontSize: '13px', fontWeight: 500 }}
                className="text-text-100 mb-4"
              >
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => {
                  const isExternal = link.href.startsWith("http");
                  return (
                    <li key={link.label}>
                      {isExternal ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-text-70 hover:text-text-100 transition-colors"
                          style={{ fontFamily: 'var(--font-geist)', fontSize: '14px' }}
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link 
                          href={link.href}
                          className="text-text-70 hover:text-text-100 transition-colors"
                          style={{ fontFamily: 'var(--font-geist)', fontSize: '14px' }}
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        
        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-border-subtle">
          {/* Copyright */}
          <p 
            style={{ fontFamily: 'var(--font-geist-mono)', fontSize: '12px' }}
            className="text-text-40"
          >
            © 2026 BrandApi Inc.
          </p>
          
          {/* Status Indicator */}
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-status-green" />
            <span 
              style={{ fontFamily: 'var(--font-geist-mono)', fontSize: '12px' }}
              className="text-text-70"
            >
              All systems operational
            </span>
          </div>
          
          {/* Social Links */}
          <div className="flex items-center gap-6">
            <a 
              href="https://mail.google.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-text-70 hover:text-text-100 transition-colors"
              aria-label="Gmail"
            >
              <GmailIcon className="w-5 h-5" />
            </a>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-text-70 hover:text-text-100 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}






