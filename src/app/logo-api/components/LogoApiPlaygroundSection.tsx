"use client";

import {
  Apple,
  ArrowLeft,
  ArrowRight,
  Building2,
  ChevronDown,
  Coins,
  Compass,
  Figma,
  Landmark,
  Loader2,
  Search,
  TrendingUp,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { DASHBOARD_URL } from "@/lib/site";

type PlaygroundBrand = {
  name: string;
  domain: string;
  identifier: string;
  kind: "domain" | "ticker" | "isin" | "crypto";
  icon:
    | "apple"
    | "figma"
    | "meta"
    | "nvidia"
    | "wise"
    | "microsoft"
    | "ethereum"
    | "bitcoin"
    | "generic";
  bg: string;
  fg: string;
};

type LogoApiLogo = {
  url: string;
  type?: string;
  variant?: string | null;
  theme?: string | null;
};

type LogoApiResponse = {
  logos?: LogoApiLogo[];
  colors?: string[];
};

type LogoApiState = {
  loading: boolean;
  error: string | null;
  data: LogoApiResponse | null;
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "";
const LOGO_API_ENDPOINT = "/api/v1/public/brand_logo";
const LOGO_API_URL = `${API_BASE_URL}${LOGO_API_ENDPOINT}`;

const emptyLogoState: LogoApiState = {
  loading: false,
  error: null,
  data: null,
};

const suggestions: PlaygroundBrand[] = [
  {
    name: "Apple",
    domain: "apple.com",
    identifier: "apple.com",
    kind: "domain",
    icon: "apple",
    bg: "#FFFFFF",
    fg: "#050505",
  },
  {
    name: "Figma",
    domain: "figma.com",
    identifier: "figma.com",
    kind: "domain",
    icon: "figma",
    bg: "#202229",
    fg: "#F24E1E",
  },
  {
    name: "Meta",
    domain: "meta.com",
    identifier: "META",
    kind: "ticker",
    icon: "meta",
    bg: "#FFFFFF",
    fg: "#0876E8",
  },
  {
    name: "NVIDIA",
    domain: "nvidia.com",
    identifier: "NVDA",
    kind: "ticker",
    icon: "nvidia",
    bg: "#76B900",
    fg: "#FFFFFF",
  },
  {
    name: "Wise",
    domain: "wise.com",
    identifier: "GB00BL9YR756",
    kind: "isin",
    icon: "wise",
    bg: "#9FE870",
    fg: "#163300",
  },
  {
    name: "Microsoft",
    domain: "microsoft.com",
    identifier: "US5949181045",
    kind: "isin",
    icon: "microsoft",
    bg: "#FFFFFF",
    fg: "#111111",
  },
  {
    name: "Ethereum",
    domain: "ethereum.org",
    identifier: "ETH",
    kind: "crypto",
    icon: "ethereum",
    bg: "#ECEEF2",
    fg: "#30333B",
  },
  {
    name: "Bitcoin",
    domain: "bitcoin.org",
    identifier: "BTC",
    kind: "crypto",
    icon: "bitcoin",
    bg: "#F7931A",
    fg: "#FFFFFF",
  },
];

function BrandMark({
  brand,
  className = "h-10 w-10",
}: {
  brand: PlaygroundBrand;
  className?: string;
}) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full ${className}`}
      style={{ backgroundColor: brand.bg, color: brand.fg }}
      aria-hidden="true"
    >
      {brand.icon === "apple" && <Apple className="h-[58%] w-[58%] fill-current" strokeWidth={0} />}
      {brand.icon === "figma" && <Figma className="h-[58%] w-[58%]" strokeWidth={2.8} />}
      {brand.icon === "meta" && (
        <svg viewBox="0 0 88 48" className="h-[52%] w-[72%]" fill="none">
          <path
            d="M8 38c8-26 18-32 30-8l4 8 4-8c12-24 22-18 30 8"
            stroke="currentColor"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
      {brand.icon === "nvidia" && <span className="text-[10px] font-black">NVIDIA</span>}
      {brand.icon === "wise" && <span className="text-[20px] font-black">↗</span>}
      {brand.icon === "microsoft" && (
        <span className="grid h-[52%] w-[52%] grid-cols-2 gap-0.5">
          <span className="bg-[#F25022]" />
          <span className="bg-[#7FBA00]" />
          <span className="bg-[#00A4EF]" />
          <span className="bg-[#FFB900]" />
        </span>
      )}
      {brand.icon === "ethereum" && (
        <svg viewBox="0 0 32 32" className="h-[68%] w-[68%]" fill="none">
          <path d="M16 3 8.5 16.4 16 12.8l7.5 3.6L16 3Z" fill="currentColor" />
          <path d="M16 14.4 8.5 18 16 29l7.5-11-7.5-3.6Z" fill="currentColor" opacity="0.72" />
        </svg>
      )}
      {brand.icon === "bitcoin" && <span className="text-[22px] font-black">₿</span>}
      {brand.icon === "generic" && <Building2 className="h-[54%] w-[54%]" strokeWidth={2.4} />}
    </span>
  );
}

function RemoteLogo({
  src,
  brand,
  className,
}: {
  src?: string;
  brand: PlaygroundBrand;
  className: string;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={`${brand.name} logo`}
        className={`${className} object-contain`}
        onError={() => setFailed(true)}
      />
    );
  }

  return <BrandMark brand={brand} className={className} />;
}

function KindIcon({ kind }: { kind: PlaygroundBrand["kind"] }) {
  if (kind === "ticker") {
    return <TrendingUp className="h-3.5 w-3.5" />;
  }

  if (kind === "isin") {
    return <Landmark className="h-3.5 w-3.5" />;
  }

  if (kind === "crypto") {
    return <Coins className="h-3.5 w-3.5" />;
  }

  return <Building2 className="h-3.5 w-3.5" />;
}

function SuggestionRow({
  brand,
  onSelect,
}: {
  brand: PlaygroundBrand;
  onSelect: (brand: PlaygroundBrand) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(brand)}
      className="flex w-full min-w-0 items-center gap-2 rounded-xl px-2 py-2 text-left transition-colors hover:bg-white/[0.04] sm:gap-3"
    >
      <BrandMark brand={brand} className="h-8 w-8" />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[14px] font-black text-text-100">{brand.name}</span>
      </span>
      <span className="flex min-w-0 max-w-[118px] shrink items-center justify-end gap-1.5 text-[12px] text-text-100 sm:max-w-[150px] sm:gap-2 sm:text-[13px]">
        <span className="truncate">{brand.identifier}</span>
        <span className="text-text-70">
          <KindIcon kind={brand.kind} />
        </span>
      </span>
    </button>
  );
}

function ControlRow({
  label,
  value,
  chevron = false,
}: {
  label: string;
  value: string;
  chevron?: boolean;
}) {
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-lg bg-white/[0.04] px-3 py-3 sm:gap-4 sm:px-4">
      <span className="w-20 shrink-0 text-[15px] font-black text-text-100 sm:w-24 sm:text-[16px]">
        {label}
      </span>
      <span className="h-px min-w-8 flex-1 border-t border-dotted border-border-interactive" />
      <span className="inline-flex h-9 min-w-[72px] items-center justify-center gap-2 rounded-md border border-border-interactive bg-bg-page px-3 font-mono text-[13px] font-black text-text-100 sm:min-w-20 sm:px-4 sm:text-[14px]">
        {value}
        {chevron && <ChevronDown className="h-3.5 w-3.5 text-text-70" />}
      </span>
    </div>
  );
}

function EmptyPreview() {
  return (
    <div className="flex min-h-[360px] min-w-0 flex-col items-center justify-center rounded-lg bg-[#3A3A3A] px-4 text-center sm:min-h-[440px] sm:px-6">
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-bg-page/25 text-text-70 sm:mb-7 sm:h-16 sm:w-16">
        <Compass className="h-7 w-7 sm:h-8 sm:w-8" />
      </div>
      <h3 className="max-w-[300px] text-[20px] font-black leading-tight text-text-100 sm:max-w-none sm:text-[22px]">
        Search for a brand to preview its logos
      </h3>
      <p className="mt-3 max-w-[300px] text-[14px] font-bold leading-6 text-text-70 sm:max-w-[390px] sm:text-[16px]">
        Type a brand name, domain, Stock/ETF ticker, ISIN or Crypto symbol to preview its logos.
      </p>
    </div>
  );
}

function normalizeDomain(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/+$/, "");
}

function toRequestUrl(domain: string) {
  const normalizedDomain = normalizeDomain(domain);

  return normalizedDomain ? `https://${normalizedDomain}/` : "";
}

function getBrandFromQuery(value: string): PlaygroundBrand | null {
  const domain = normalizeDomain(value);

  if (!domain) {
    return null;
  }

  const existingBrand = suggestions.find(
    (brand) =>
      normalizeDomain(brand.domain) === domain ||
      normalizeDomain(brand.identifier) === domain ||
      brand.name.toLowerCase() === domain
  );

  if (existingBrand) {
    return existingBrand;
  }

  const name = domain
    .split(".")[0]
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

  return {
    name,
    domain,
    identifier: domain,
    kind: "domain",
    icon: "generic",
    bg: "#11151E",
    fg: "#ECEEF2",
  };
}

function SelectedPreview({
  brand,
  logoState,
  activeLogoIndex,
  setActiveLogoIndex,
}: {
  brand: PlaygroundBrand;
  logoState: LogoApiState;
  activeLogoIndex: number;
  setActiveLogoIndex: (index: number) => void;
}) {
  const loading = logoState.loading;
  const logos = logoState.data?.logos?.filter((logo) => logo.url) ?? [];
  const colors = logoState.data?.colors ?? [];
  const activeLogo = logos[activeLogoIndex] ?? logos[0];
  const variants = logos.slice(0, 3).map((logo, index) => ({
    bg: colors[index] ?? (index === 0 ? "#FFFFFF" : "#3A3A3A"),
    fg: index === 0 ? "#050505" : "#FFFFFF",
    src: logo.url,
  }));

  function handlePrevious() {
    if (!logos.length) {
      return;
    }

    setActiveLogoIndex(activeLogoIndex === 0 ? logos.length - 1 : activeLogoIndex - 1);
  }

  function handleNext() {
    if (!logos.length) {
      return;
    }

    setActiveLogoIndex(activeLogoIndex >= logos.length - 1 ? 0 : activeLogoIndex + 1);
  }

  return (
    <>
      <div className="relative flex min-h-[260px] min-w-0 items-center justify-center rounded-lg bg-[#3A3A3A] sm:min-h-[328px]">
        <button
          type="button"
          onClick={handlePrevious}
          className="absolute left-3 flex h-9 w-9 items-center justify-center rounded-full bg-bg-page/35 text-text-70 sm:left-4 sm:h-10 sm:w-10"
          aria-label="Previous logo"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="relative flex h-[116px] w-[116px] items-center justify-center bg-white p-5 sm:h-[150px] sm:w-[150px] sm:p-6">
          {loading ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white text-bg-page">
              <Loader2 className="h-7 w-7 animate-spin" />
              <span className="text-[11px] font-black uppercase tracking-wide">Loading</span>
            </div>
          ) : activeLogo ? (
            <RemoteLogo src={activeLogo.url} brand={brand} className="h-full w-full" />
          ) : (
            <div className="flex flex-col items-center gap-2 text-bg-page/50">
              <Building2 className="h-8 w-8" />
              <span className="text-[11px] font-black uppercase">No logo</span>
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={handleNext}
          className="absolute right-3 flex h-9 w-9 items-center justify-center rounded-full bg-bg-page/35 text-text-70 sm:right-4 sm:h-10 sm:w-10"
          aria-label="Next logo"
        >
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-4 flex min-h-20 flex-wrap gap-2 sm:min-h-24 sm:gap-3">
        {loading
          ? [0, 1, 2].map((item) => (
              <div
                key={item}
                className="flex h-20 w-20 items-center justify-center rounded-xl border border-border-interactive bg-white/[0.06] sm:h-24 sm:w-24"
              >
                <Loader2 className="h-5 w-5 animate-spin text-text-70" />
              </div>
            ))
          : variants.map((variant, index) => (
              <button
                key={`${variant.bg}-${index}`}
                type="button"
                onClick={() => setActiveLogoIndex(index)}
                className={`flex h-20 w-20 items-center justify-center rounded-xl border sm:h-24 sm:w-24 ${
                  index === activeLogoIndex
                    ? "border-text-100 bg-white"
                    : "border-border-interactive"
                }`}
                style={{ backgroundColor: variant.bg }}
              >
                <RemoteLogo
                  src={variant.src}
                  brand={{ ...brand, bg: variant.bg, fg: variant.fg }}
                  className="h-12 w-12 sm:h-16 sm:w-16"
                />
              </button>
            ))}
      </div>
      {logoState.error && (
        <p className="mt-3 rounded-lg bg-red-500/10 px-4 py-3 text-[13px] text-red-200">
          API error: {logoState.error}
        </p>
      )}
    </>
  );
}

export function LogoApiPlaygroundSection() {
  const [selectedBrand, setSelectedBrand] = useState<PlaygroundBrand | null>(null);
  const [query, setQuery] = useState("");
  const [logoState, setLogoState] = useState<LogoApiState>(emptyLogoState);
  const [activeLogoIndex, setActiveLogoIndex] = useState(0);
  const requestIdRef = useRef(0);
  const abortControllerRef = useRef<AbortController | null>(null);

  const endpoint = useMemo(() => {
    const domain = selectedBrand?.domain ?? "example.com";

    if (selectedBrand) {
      return `https://cdn.brandfetch.io/domain/${domain}/w/400/h/400?c=<clientId>`;
    }

    return `https://cdn.brandfetch.io/domain/${domain}?c=<clientId>`;
  }, [selectedBrand]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  async function fetchBrandLogos(brand: PlaygroundBrand) {
    requestIdRef.current += 1;
    const requestId = requestIdRef.current;
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setLogoState({
      loading: true,
      error: null,
      data: null,
    });
    setActiveLogoIndex(0);

    try {
      if (!LOGO_API_URL) {
        throw new Error("NEXT_PUBLIC_API_URL is not configured");
      }

      const response = await fetch(LOGO_API_URL, {
        method: "POST",
        headers: {
          accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          url: toRequestUrl(brand.domain),
        }),
        signal: controller.signal,
      });
      const data = (await response.json()) as LogoApiResponse & {
        error?: string;
        message?: string;
      };

      if (requestIdRef.current !== requestId) {
        return;
      }

      if (!response.ok) {
        throw new Error(data.message ?? data.error ?? `${response.status} ${response.statusText}`);
      }

      setLogoState({
        loading: false,
        error: null,
        data,
      });
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }

      if (requestIdRef.current !== requestId) {
        return;
      }

      setLogoState({
        loading: false,
        error: error instanceof Error ? error.message : "Unable to fetch logos",
        data: null,
      });
    }
  }

  function handleSelect(brand: PlaygroundBrand) {
    setSelectedBrand(brand);
    setQuery(brand.domain);
    fetchBrandLogos(brand);
  }

  function handleSearch() {
    const brand = getBrandFromQuery(query);

    if (!brand) {
      return;
    }

    handleSelect(brand);
  }

  function handleClear() {
    requestIdRef.current += 1;
    abortControllerRef.current?.abort();
    setSelectedBrand(null);
    setQuery("");
    setLogoState(emptyLogoState);
    setActiveLogoIndex(0);
  }

  return (
    <section id="demo" className="overflow-hidden bg-bg-page px-3 py-20 sm:px-6 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1160px]">
        <div className="text-center">
          <p className="text-[16px] font-black uppercase tracking-wide text-[#A78BFA]">
            Logo Playground
          </p>
          <h2
            className="mx-auto mt-4 max-w-[920px] bg-gradient-to-b from-text-100 via-text-100 to-text-70 bg-clip-text text-[32px] font-black leading-[1.15] text-transparent sm:text-[52px]"
            style={{
              fontFamily: "var(--font-geist)",
              textShadow: "0 0 22px rgba(236, 238, 242, 0.14)",
            }}
          >
            The logo layer for modern products and AI
          </h2>
        </div>

        <div className="mt-9 rounded-2xl border border-border-subtle bg-bg-page/70 p-2 sm:mt-12 sm:p-3">
          <label className="flex h-12 min-w-0 items-center gap-2 rounded-xl border border-border-interactive bg-bg-surface-1 px-3 sm:gap-4 sm:px-5">
            <Building2 className="h-4 w-4 text-text-70" />
            <ChevronDown className="h-3.5 w-3.5 text-text-70" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  handleSearch();
                }
              }}
              className="min-w-0 flex-1 bg-transparent text-[15px] font-black text-text-100 outline-none placeholder:font-normal placeholder:text-text-70"
              placeholder="Enter a brand or domain name (e.g. apple.com)"
            />
            {selectedBrand ? (
              <button
                type="button"
                onClick={handleClear}
                className="text-text-100 transition-colors hover:text-accent-volt"
                aria-label="Clear brand"
              >
                <X className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSearch}
                className="text-text-100 transition-colors hover:text-accent-volt"
                aria-label="Search brand logos"
              >
                <Search className="h-4 w-4" />
              </button>
            )}
          </label>
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-border-subtle bg-bg-page/70 p-2 sm:p-3">
          {selectedBrand ? (
            <div className="grid min-w-0 gap-4 sm:gap-5 lg:grid-cols-[minmax(0,1fr)_328px]">
              <div className="flex h-full min-w-0 flex-col">
                <SelectedPreview
                  brand={selectedBrand}
                  logoState={logoState}
                  activeLogoIndex={activeLogoIndex}
                  setActiveLogoIndex={setActiveLogoIndex}
                />
                <div className="mt-4 break-all rounded-2xl bg-white/[0.10] px-4 py-3 font-mono text-[12px] font-bold leading-6 text-text-70 sm:mt-auto sm:rounded-full sm:px-5 sm:text-[14px]">
                  https://cdn.brandfetch.io/domain/
                  <span className="text-text-100">{selectedBrand.domain}</span>
                  /w/400/h/400?c=<span className="text-accent-volt">&lt;clientId&gt;</span>
                </div>
              </div>

              <div className="flex min-w-0 flex-col justify-between rounded-lg bg-bg-surface-1 p-3 sm:p-4">
                <div className="space-y-3">
                  <ControlRow label="Theme" value="dark" chevron />
                  <ControlRow label="Fallback" value="lettermark" chevron />
                  <ControlRow label="Height" value="400" />
                  <ControlRow label="Width" value="400" />
                  <ControlRow
                    label="Type"
                    value={logoState.data?.logos?.[activeLogoIndex]?.variant ?? "icon"}
                    chevron
                  />
                </div>

                <div className="mt-10 rounded-lg bg-status-green/15 px-4 py-4 text-[13px] leading-6 text-status-green">
                  Logo API is free to use and we don&apos;t ask for any attribution.
                </div>
                <a
                  href={DASHBOARD_URL}
                  className="mt-5 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-syntax-blue px-6 text-[15px] font-black text-white transition-colors duration-150 hover:brightness-110"
                >
                  Get free Client ID
                  <span className="flex h-5 w-5 items-center justify-center rounded-md bg-white/20 text-[12px]">
                    R
                  </span>
                </a>
              </div>
            </div>
          ) : (
            <div className="grid min-w-0 gap-4 sm:gap-5 lg:grid-cols-[minmax(0,1fr)_328px]">
              <EmptyPreview />
              <div className="min-w-0 rounded-lg bg-bg-surface-1 p-4 sm:p-5">
                <h3 className="mb-4 text-[13px] font-black uppercase text-text-100">Suggestions</h3>
                <div className="space-y-2">
                  {suggestions.map((brand) => (
                    <SuggestionRow key={brand.name} brand={brand} onSelect={handleSelect} />
                  ))}
                </div>
              </div>
              <div className="break-all rounded-2xl bg-white/[0.10] px-4 py-3 font-mono text-[12px] font-bold leading-6 text-text-70 sm:rounded-full sm:px-5 sm:text-[14px] lg:col-span-1">
                {endpoint.replace("<clientId>", "")}
                <span className="text-accent-volt">&lt;clientId&gt;</span>
              </div>
              <a
                href={DASHBOARD_URL}
                className="inline-flex h-12 items-center justify-center rounded-full bg-white/[0.22] px-6 text-[15px] font-black text-text-70 transition-colors duration-150 hover:bg-syntax-blue hover:text-white"
              >
                Get free Client ID
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
