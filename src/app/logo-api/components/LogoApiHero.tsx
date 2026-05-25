"use client";

import { type Dispatch, type SetStateAction } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CloudLightning,
  Code2,
  Copy,
  Loader2,
  Search,
} from "lucide-react";
import {
  LOGO_FORMATS,
  LOGO_THEMES,
  LOGO_VARIANTS,
  type LogoFormatId,
  type LogoThemeId,
  type LogoVariantId,
} from "../constants/logoApi";
import type { BrandDisplay, BrandFetchState, BrandSearchResult, SearchState } from "../types";

type LogoApiHeroProps = {
  searchTerm: string;
  setSearchTerm: Dispatch<SetStateAction<string>>;
  selectedBrand: BrandSearchResult | null;
  setSelectedBrand: Dispatch<SetStateAction<BrandSearchResult | null>>;
  searchState: SearchState;
  brandFetchState: BrandFetchState;
  activeVariant: LogoVariantId;
  setActiveVariant: Dispatch<SetStateAction<LogoVariantId>>;
  activeTheme: LogoThemeId;
  setActiveTheme: Dispatch<SetStateAction<LogoThemeId>>;
  activeFormat: LogoFormatId;
  setActiveFormat: Dispatch<SetStateAction<LogoFormatId>>;
  size: number;
  setSize: Dispatch<SetStateAction<number>>;
  copied: boolean;
  handleCopy: () => void;
  display: BrandDisplay;
  lookupUrl: string;
  logoSrc?: string;
  isLoading: boolean;
  canShowLogo: boolean;
  onLogoError: () => void;
};

export function LogoApiHero({
  searchTerm,
  setSearchTerm,
  selectedBrand,
  setSelectedBrand,
  searchState,
  brandFetchState,
  activeVariant,
  setActiveVariant,
  activeTheme,
  setActiveTheme,
  activeFormat,
  setActiveFormat,
  size,
  setSize,
  copied,
  handleCopy,
  display,
  lookupUrl,
  logoSrc,
  isLoading,
  canShowLogo,
  onLogoError,
}: LogoApiHeroProps) {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] h-[60%] w-[60%] rounded-full bg-accent-volt/5 blur-[120px]" />
        <div className="absolute bottom-[-20%] left-[-10%] h-[50%] w-[50%] rounded-full bg-blue-500/5 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="mb-14 text-center sm:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-syntax-blue/20 bg-syntax-blue/10 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-syntax-blue">
              <CloudLightning className="h-3.5 w-3.5" />
              Live Brand Fetch
            </div>
            <h1
              className="mb-6 text-4xl font-black leading-none tracking-tight sm:mb-8 sm:text-6xl md:text-8xl"
              style={{ fontFamily: "var(--font-geist)" }}
            >
              Logo delivery, <br />
              <span className="bg-gradient-to-r from-syntax-blue to-accent-volt bg-clip-text text-transparent">
                connected to your API.
              </span>
            </h1>
            <p
              className="mx-auto mb-10 max-w-[720px] text-base leading-relaxed text-text-70 sm:mb-12 sm:text-xl"
              style={{ fontFamily: "var(--font-geist)" }}
            >
              Type a brand name, choose a relevant result, and the page posts to Brand Fetch to
              render the real logo and profile data.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="relative mx-auto max-w-[1060px]"
        >
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-syntax-blue/20 to-primary/20 opacity-30 blur-3xl sm:rounded-[48px]" />
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-2xl shadow-shadow-color/20 backdrop-blur-2xl sm:rounded-[48px]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="border-b border-border bg-card p-5 sm:p-10 lg:col-span-5 lg:border-r lg:border-b-0 lg:p-14">
                <div className="space-y-8 sm:space-y-10">
                  <div>
                    <label className="mb-4 block text-[10px] font-bold uppercase tracking-widest text-text-40">
                      Search Brand
                    </label>
                    <div className="relative group">
                      <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-40 transition-colors group-focus-within:text-syntax-blue" />
                      <input
                        type="text"
                        value={searchTerm}
                        onChange={(event) => setSearchTerm(event.target.value)}
                        className="w-full rounded-2xl border border-border bg-input-background py-4 pr-12 pl-12 font-mono text-sm text-text-100 shadow-inner transition-[border-color,box-shadow] duration-150 focus:border-syntax-blue/50 focus:outline-none"
                        placeholder="linear, stripe, apple..."
                      />
                      {searchState.loading && (
                        <Loader2 className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-syntax-blue" />
                      )}
                    </div>

                    <div className="mt-4 space-y-2">
                      {searchState.error && (
                        <div className="flex items-start gap-2 rounded-xl border border-destructive/20 bg-destructive/10 px-3 py-2 text-[12px] text-destructive">
                          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          <span>{searchState.error}</span>
                        </div>
                      )}

                      {!searchState.loading &&
                        searchTerm.trim() &&
                        !searchState.error &&
                        searchState.results.length === 0 && (
                          <div className="rounded-xl border border-border bg-muted/50 px-3 py-2 text-[12px] text-text-40">
                            No matching brand found.
                          </div>
                        )}

                      {searchState.results.map((result) => (
                        <button
                          key={`${result.id ?? result.domain}-${result.domain}`}
                          type="button"
                          onClick={() => setSelectedBrand(result)}
                          className={`flex w-full items-center gap-3 rounded-2xl border px-3 py-3 text-left transition-colors duration-150 ${
                            selectedBrand?.domain === result.domain
                              ? "border-syntax-blue/40 bg-syntax-blue/10"
                              : "border-border bg-muted/50 hover:border-border-interactive hover:bg-muted"
                          }`}
                        >
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-card">
                            {result.logo ? (
                              <img
                                src={result.logo}
                                alt=""
                                className="max-h-7 max-w-7 object-contain"
                              />
                            ) : (
                              <span className="text-sm font-black text-foreground">
                                {result.name.charAt(0).toUpperCase()}
                              </span>
                            )}
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate text-sm font-black text-text-100">
                              {result.name}
                            </span>
                            <span className="block truncate text-[11px] font-mono text-text-40">
                              {result.domain}
                            </span>
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                    <div>
                      <label className="mb-4 block text-[10px] font-bold uppercase tracking-widest text-text-40">
                        Variant
                      </label>
                      <select
                        value={activeVariant}
                        onChange={(event) => setActiveVariant(event.target.value as LogoVariantId)}
                        className="w-full cursor-pointer appearance-none rounded-xl border border-border bg-input-background p-3 text-sm font-bold text-text-100 transition-[border-color,box-shadow] duration-150 focus:border-primary focus:outline-none"
                      >
                        {LOGO_VARIANTS.map((variant) => (
                          <option key={variant.id} value={variant.id} className="bg-bg-surface-1">
                            {variant.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-4 block text-[10px] font-bold uppercase tracking-widest text-text-40">
                        Format
                      </label>
                      <div className="flex rounded-xl border border-border bg-muted p-1">
                        {LOGO_FORMATS.map((format) => (
                          <button
                            key={format.id}
                            type="button"
                            onClick={() => setActiveFormat(format.id)}
                            className={`flex-1 rounded-lg py-2 text-[10px] font-black transition-colors duration-150 ${
                              activeFormat === format.id
                                ? "bg-card text-foreground shadow-xl"
                                : "text-text-40 hover:text-text-70"
                            }`}
                          >
                            {format.id.toUpperCase()}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-text-40">
                        Theme & Appearance
                      </label>
                          <span className="rounded border border-syntax-blue/20 bg-syntax-blue/10 px-2 py-0.5 font-mono text-[10px] text-syntax-blue">
                        LIVE_DATA
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                      {LOGO_THEMES.map((theme) => (
                        <button
                          key={theme.id}
                          type="button"
                          onClick={() => setActiveTheme(theme.id)}
                          className={`flex items-center justify-center gap-3 rounded-2xl border py-4 transition-colors duration-150 ${
                            activeTheme === theme.id
                              ? "border-border-interactive bg-muted text-foreground"
                              : "border-border bg-transparent text-text-40 hover:border-border-interactive hover:text-text-70"
                          }`}
                        >
                          <theme.icon className="h-4 w-4" />
                          <span className="text-sm font-bold">{theme.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-text-40">
                        Size
                      </label>
                      <span className="font-mono text-[10px] text-text-100">
                        {size}x{size}px
                      </span>
                    </div>
                    <input
                      type="range"
                      min="32"
                      max="512"
                      value={size}
                      onChange={(event) => setSize(parseInt(event.target.value, 10))}
                      className="h-1.5 w-full cursor-pointer rounded-full bg-muted accent-syntax-blue"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between bg-muted/40 p-5 sm:p-10 lg:col-span-7 lg:p-14">
                <div className="relative flex min-h-[340px] flex-1 flex-col items-center justify-center sm:min-h-[400px]">
                  <div className="absolute top-0 left-0 flex items-center gap-2">
                    <div className="h-2 w-2 animate-pulse rounded-full bg-status-green" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-text-40">
                      Brand Fetch Preview
                    </span>
                  </div>

                  <div
                    className={`group relative flex aspect-square w-full max-w-[240px] items-center justify-center overflow-hidden rounded-3xl shadow-2xl shadow-shadow-color/30 sm:max-w-[320px] sm:rounded-[48px] ${
                      activeTheme === "dark"
                        ? "border border-border bg-background"
                        : "border border-border bg-card shadow-2xl"
                    }`}
                  >
                    <div
                      className={`absolute inset-0 opacity-[0.05] ${
                        activeTheme === "light" ? "invert" : ""
                      }`}
                      style={{
                        backgroundImage:
                          "linear-gradient(color-mix(in srgb, var(--foreground) 16%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--foreground) 16%, transparent) 1px, transparent 1px)",
                        backgroundSize: "24px 24px",
                      }}
                    />

                    <AnimatePresence mode="wait">
                      {isLoading ? (
                        <motion.div
                          key="loader"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex flex-col items-center gap-4"
                        >
                          <div className="h-12 w-12 animate-spin rounded-full border-2 border-syntax-blue/20 border-t-syntax-blue" />
                          <span className="font-mono text-[10px] text-syntax-blue">
                            FETCHING...
                          </span>
                        </motion.div>
                      ) : canShowLogo ? (
                        <motion.img
                          key={logoSrc}
                          initial={{ opacity: 0, scale: 0.8, rotate: -5, filter: "blur(10px)" }}
                          animate={{ opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }}
                          src={logoSrc}
                          alt={`${display.name} logo`}
                          className="relative z-10 object-contain drop-shadow-2xl"
                          style={{
                            maxWidth: "70%",
                            maxHeight: "70%",
                            width: `${Math.min(size, 224)}px`,
                            height: `${Math.min(size, 224)}px`,
                          }}
                          onError={onLogoError}
                        />
                      ) : (
                        <motion.div
                          key="fallback"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                           className="relative z-10 flex h-24 w-24 items-center justify-center rounded-3xl bg-foreground text-4xl font-black text-background"
                        >
                          {display.name.charAt(0).toUpperCase()}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="absolute right-6 bottom-6 rounded-xl border border-border bg-popover/80 px-3 py-1.5 opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-text-40">
                        Source: Brand Fetch
                      </span>
                    </div>
                  </div>

                  <div className="mt-8 w-full max-w-[520px] text-center">
                    <h2 className="text-2xl font-black tracking-tight text-text-100 sm:text-3xl">
                      {display.name}
                    </h2>
                    {display.domain && (
                      <p className="mt-2 font-mono text-sm text-text-40">{display.domain}</p>
                    )}
                    {display.description && (
                      <p className="mx-auto mt-4 line-clamp-3 max-w-[460px] text-sm leading-6 text-text-70">
                        {display.description}
                      </p>
                    )}
                    {brandFetchState.error && (
                      <div className="mx-auto mt-5 flex max-w-[420px] items-start gap-2 rounded-xl border border-destructive/20 bg-destructive/10 px-4 py-3 text-left text-[12px] text-destructive">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{brandFetchState.error}</span>
                      </div>
                    )}
                    {(display.category || display.colors.length > 0) && (
                      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                        {display.category && (
                          <span className="rounded-full border border-border bg-muted px-3 py-1 text-[11px] font-black text-text-70">
                            {display.category}
                          </span>
                        )}
                        {display.colors.map((color) => (
                          <span
                            key={color}
                            className="h-7 w-7 rounded-full border border-border"
                            style={{ backgroundColor: color }}
                            title={color}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-12 space-y-4">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2">
                      <Code2 className="h-4 w-4 text-syntax-blue" />
                      <span className="text-xs font-bold uppercase tracking-widest text-text-70">
                        Brand Fetch Request
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="flex items-center justify-center gap-2 rounded-xl border border-border bg-muted px-4 py-2 text-xs font-bold text-text-100 transition-colors duration-150 hover:bg-accent"
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-accent-volt" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copied ? "Copied" : "Copy Result"}
                    </button>
                  </div>
                  <div className="rounded-2xl border border-border bg-background p-4 sm:p-6">
                    <code className="custom-scrollbar block overflow-x-auto whitespace-pre text-[13px] leading-relaxed text-text-70">
                      <span className="text-syntax-blue">POST</span>{" "}
              
                      {"\n"}
                      <span className="text-text-40">body</span>:{" "}
                      <span className="text-accent-volt">
                        {JSON.stringify({ url: lookupUrl || "Select a brand", logo: false })}
                      </span>
                      {logoSrc && (
                        <>
                          {"\n"}
                          <span className="text-text-40">logo</span>:{" "}
                          <span className="text-accent-volt">{logoSrc}</span>
                        </>
                      )}
                    </code>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
