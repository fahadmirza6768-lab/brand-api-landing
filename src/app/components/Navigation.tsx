"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown, Box, Image as ImageIcon } from "lucide-react";
import { DASHBOARD_URL, DOCS_URL } from "@/lib/site";
import { ThemeToggle } from "./theme/ThemeToggle";

const productLinks = [
  { label: "Brand API", href: "/brand-api", icon: "Box" },
  { label: "Logo API", href: "/logo-api", icon: "Image" },
];

const navLinks = [
  { label: "Playground", href: "/playground" },
  { label: "Docs", href: DOCS_URL },
  { label: "SDKs", href: "/sdks" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
];

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/90 backdrop-blur-[24px]"
      >
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 hover:opacity-90 transition-opacity">
            <Image
              src="/logo.png"
              alt="BrandApi"
              width={28}
              height={28}
              priority
              className="rounded-md"
            />
            <span
              style={{
                fontFamily: "var(--font-geist)",
                fontWeight: 600,
                fontSize: "15px",
              }}
              className="text-text-100"
            >
              BrandApi
            </span>
          </Link>

          {/* Center Nav — Desktop */}
          <div
            className="hidden lg:flex items-center gap-8 text-text-70"
            style={{ fontFamily: "var(--font-geist)", fontSize: "14px" }}
          >
            {/* Products Dropdown */}
            <div className="relative group py-4">
              <button
                type="button"
                className="flex items-center gap-1.5 hover:text-text-100 transition-colors"
              >
                Products
                <ChevronDown className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
              </button>

              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition duration-150">
                <div className="w-64 rounded-2xl border border-border bg-popover p-2 text-popover-foreground shadow-2xl shadow-shadow-color/20 backdrop-blur-xl">
                  {productLinks.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="flex items-center gap-3 p-3 rounded-xl transition-colors hover:bg-muted group/item"
                    >
                      <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground group-hover/item:text-primary transition-colors">
                        {link.label === "Brand API" ? (
                          <Box className="w-5 h-5" />
                        ) : (
                          <ImageIcon className="w-5 h-5" />
                        )}
                      </div>
                      <div>
                        <div className="text-text-100 font-semibold text-sm mb-0.5">
                          {link.label}
                        </div>
                        <div className="text-text-40 text-[11px] leading-tight">
                          {link.label === "Brand API"
                            ? "Deep brand data & insights"
                            : "CDN-ready logo delivery"}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {navLinks.map((link) =>
              link.href.startsWith("/") && !link.href.startsWith("/#") ? (
                <Link
                  key={link.label}
                  href={link.href}
                  className="hover:text-text-100 transition-colors"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  className="hover:text-text-100 transition-colors"
                >
                  {link.label}
                </a>
              )
            )}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href={DASHBOARD_URL}
                className="hidden sm:block rounded-full bg-primary px-4 py-2 text-primary-foreground transition-transform duration-150 hover:scale-[1.01] hover:brightness-110"
              style={{
                fontFamily: "var(--font-geist-mono)",
                fontSize: "13px",
                fontWeight: 500,
              }}
            >
              Get API Key
            </a>
            <ThemeToggle />

            {/* Mobile hamburger */}
            <button
              type="button"
              className="lg:hidden text-text-100 p-1"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div
            className="lg:hidden border-t border-border max-h-[calc(100dvh-3.5rem)] overflow-y-auto bg-background/98 backdrop-blur-xl"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {/* Mobile Products */}
              <div className="px-3 py-2">
                <div className="text-[11px] font-bold text-text-40 uppercase tracking-widest mb-3 px-1">
                  Products
                </div>
                <div className="flex flex-col gap-1">
                  {productLinks.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3 py-2.5 px-3 rounded-lg hover:bg-muted transition-colors"
                    >
                      <div className="w-8 h-8 rounded-md bg-muted flex items-center justify-center text-muted-foreground">
                        {link.label === "Brand API" ? (
                          <Box className="w-4 h-4" />
                        ) : (
                          <ImageIcon className="w-4 h-4" />
                        )}
                      </div>
                      <span className="text-sm font-medium text-text-100">{link.label}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="h-px bg-border-subtle my-2 mx-3" />

              {navLinks.map((link) =>
                link.href.startsWith("/") && !link.href.startsWith("/#") ? (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-3 px-3 rounded-lg text-text-70 hover:text-text-100 hover:bg-muted transition-colors"
                    style={{
                      fontFamily: "var(--font-geist)",
                      fontSize: "15px",
                    }}
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-3 px-3 rounded-lg text-text-70 hover:text-text-100 hover:bg-muted transition-colors"
                    style={{
                      fontFamily: "var(--font-geist)",
                      fontSize: "15px",
                    }}
                  >
                    {link.label}
                  </a>
                )
              )}
              <div className="mt-3 pt-3 border-t border-border-subtle flex flex-col gap-3">
                <a
                  href={DASHBOARD_URL}
                  onClick={() => setMobileOpen(false)}
                  className="w-full py-3 bg-primary text-primary-foreground rounded-xl hover:brightness-110 transition-colors duration-150 flex items-center justify-center"
                  style={{
                    fontFamily: "var(--font-geist-mono)",
                    fontSize: "14px",
                    fontWeight: 500,
                  }}
                >
                  Get API Key
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
