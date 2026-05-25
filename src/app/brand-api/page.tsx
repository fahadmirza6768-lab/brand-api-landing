"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { BrandApiCustomersSection } from "./components/BrandApiCustomersSection";
import { BrandApiDemoSection } from "./components/BrandApiDemoSection";
import { BrandApiHeader } from "./components/BrandApiHeader";
import { BrandApiOneCallSection } from "./components/BrandApiOneCallSection";
import { BrandApiOtherProductsSection } from "./components/BrandApiOtherProductsSection";
import { BrandApiSuccessStorySection } from "./components/BrandApiSuccessStorySection";
import { BrandApiTestimonialSection } from "./components/BrandApiTestimonialSection";
import { BrandApiVisualAssetsSection } from "./components/BrandApiVisualAssetsSection";

const lookupTypes = [
  {
    id: "domain",
    label: "Domain name",
    placeholder: "Enter a brand or domain name (e.g. apple.com)",
  },
  {
    id: "ticker",
    label: "Stock or ETF ticker",
    placeholder: "Enter a stock or ETF ticker (e.g. AAPL)",
  },
  {
    id: "isin",
    label: "ISIN",
    placeholder: "Enter an ISIN (e.g. US0378331005)",
  },
  {
    id: "crypto",
    label: "Crypto symbol",
    placeholder: "Enter a crypto symbol (e.g. BTC)",
  },
] as const;

type LookupTypeId = (typeof lookupTypes)[number]["id"];

export default function BrandAPI() {
  const [lookupType, setLookupType] = useState<LookupTypeId>("domain");
  const [query, setQuery] = useState("");
  const [selectorOpen, setSelectorOpen] = useState(false);
  const selectorRef = useRef<HTMLDivElement>(null);

  const activeType = useMemo(
    () => lookupTypes.find((type) => type.id === lookupType) ?? lookupTypes[0],
    [lookupType]
  );

  useEffect(() => {
    if (!selectorOpen) {
      return;
    }

    function handlePointerDown(event: MouseEvent | TouchEvent) {
      if (!selectorRef.current?.contains(event.target as Node)) {
        setSelectorOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectorOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectorOpen]);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary">
      <Navigation />

      <main className="bg-background">
        <section className="relative overflow-hidden bg-background pt-28 pb-14 sm:pt-32 sm:pb-16">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at 12% 8%, color-mix(in srgb, var(--primary) 12%, transparent), transparent 36%), radial-gradient(ellipse at 88% 12%, color-mix(in srgb, var(--syntax-blue) 18%, transparent), transparent 42%), linear-gradient(180deg, color-mix(in srgb, var(--bg-surface-2) 36%, transparent) 0%, color-mix(in srgb, var(--bg-page) 72%, transparent) 64%, var(--bg-page) 100%)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
            style={{
              background: "linear-gradient(180deg, transparent, var(--bg-page) 88%)",
            }}
          />

          <div className="relative mx-auto max-w-[1160px] px-4 sm:px-6">
            <BrandApiHeader />
          </div>
        </section>

        <section className="relative mx-auto max-w-[1160px] px-4 pb-16 sm:px-6 lg:pb-24">
          <div className="mx-auto max-w-[1160px]">
            <div className="relative z-30 rounded-lg border border-border bg-card/80 p-2 shadow-2xl shadow-shadow-color/20 backdrop-blur-xl sm:p-3">
              <div className="flex flex-col gap-2 md:flex-row">
                <div ref={selectorRef} className="relative md:w-[212px]">
                  <button
                    type="button"
                    onClick={() => setSelectorOpen((open) => !open)}
                    className="flex h-12 w-full items-center justify-between rounded-md border border-border-interactive bg-input-background px-4 text-left text-[14px] font-medium text-text-100 transition-colors duration-150 hover:border-primary/40"
                    aria-expanded={selectorOpen}
                  >
                    {activeType.label}
                    <ChevronDown className="h-4 w-4 text-text-70" />
                  </button>

                  {selectorOpen && (
                    <div className="absolute left-0 top-[calc(100%+8px)] z-50 w-full overflow-hidden rounded-md border border-border bg-popover text-popover-foreground shadow-2xl shadow-shadow-color/20">
                      {lookupTypes.map((type) => (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => {
                            setLookupType(type.id);
                            setSelectorOpen(false);
                          }}
                          className={`block h-11 w-full px-4 text-left text-[14px] transition-colors ${
                            lookupType === type.id
                              ? "bg-muted text-text-100"
                              : "text-text-70 hover:bg-muted hover:text-text-100"
                          }`}
                        >
                          {type.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <label className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-70" />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    className="h-12 w-full rounded-md border border-border-interactive bg-input-background pl-12 pr-12 text-[14px] text-text-100 outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-muted-foreground focus:border-ring"
                    placeholder={activeType.placeholder}
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      className="absolute right-4 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-text-70 transition-colors hover:bg-muted hover:text-text-100"
                      aria-label="Clear search"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </label>
              </div>
            </div>

            <BrandApiDemoSection query={query} setLookupType={setLookupType} setQuery={setQuery} />
          </div>
        </section>

        <BrandApiCustomersSection />
        <BrandApiOneCallSection />
        <BrandApiVisualAssetsSection />
        <BrandApiSuccessStorySection />
        <BrandApiTestimonialSection />
        <BrandApiOtherProductsSection />
      </main>

      <Footer />
    </div>
  );
}
