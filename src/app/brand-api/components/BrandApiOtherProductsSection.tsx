import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { DOCS_URL } from "@/lib/site";

const logoApiRows = [
  { name: "Cashapp", domain: "cash.app", category: "Finance", color: "bg-[#00D632]" },
  { name: "Oscar", domain: "hioscar.com", category: "Health", color: "bg-[#564CFF]" },
  { name: "Asana", domain: "asana.com", category: "Productivity", color: "bg-card" },
] as const;

const searchGrid = [
  { label: "S", bg: "bg-[#1DB954]", fg: "text-[#0F3D24]" },
  { label: "★", bg: "bg-[#2B6D51]", fg: "text-white" },
  { label: "P", bg: "bg-[#253D63]", fg: "text-[#4FA3FF]" },
  { label: "N", bg: "bg-foreground", fg: "text-background" },
  { label: "LEGO", bg: "bg-[#C12A20]", fg: "text-[#F5CA29]" },
  { label: "A", bg: "bg-[#E6E6E6]", fg: "text-foreground" },
  { label: "intel", bg: "bg-[#0B7892]", fg: "text-primary-foreground" },
  { label: "SAMSUNG", bg: "bg-foreground", fg: "text-background" },
  { label: "DELL", bg: "bg-[#C7CDD4]", fg: "text-[#2572A7]" },
] as const;

const searchResults = [
  { name: "Whatsapp", domain: "whatsapp.com", bg: "bg-[#25D366]", label: "W" },
  { name: "Webflow", domain: "webflow.com", bg: "bg-[#146EF5]", label: "W" },
  { name: "Wikipedia", domain: "wikipedia.com", bg: "bg-card", label: "W" },
] as const;

function CardShell({
  title,
  subtitle,
  href,
  children,
}: {
  title: string;
  subtitle: string;
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group relative overflow-hidden rounded-lg border border-border bg-card p-5 hover:border-border-interactive"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-[22px] font-black text-text-100">{title}</h3>
          <p className="mt-2 text-[15px] text-text-70">{subtitle}</p>
        </div>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-text-100 transition-colors duration-150 group-hover:bg-primary group-hover:text-primary-foreground">
          <ArrowUpRight className="h-5 w-5" />
        </div>
      </div>

      <div className="mt-7 h-[300px] overflow-hidden">{children}</div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-bg-surface-1 to-transparent" />
    </Link>
  );
}

function LogoApiPreview() {
  return (
    <div className="relative h-full rounded-t-lg border border-border-interactive bg-muted/50 p-4">
      <div className="mb-7 flex items-center justify-between border-b border-border-subtle pb-5">
        <div className="flex items-center gap-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-card text-text-70">
            ▣
          </div>
          <div className="h-3 w-24 rounded-full bg-muted" />
        </div>
        <div className="h-6 w-20 rounded-full bg-muted" />
      </div>

      <div className="mb-5 grid grid-cols-3 gap-8 px-28">
        <div className="h-3 rounded-full bg-muted" />
        <div className="h-3 rounded-full bg-muted" />
        <div className="h-3 rounded-full bg-muted" />
      </div>

      <div className="space-y-4">
        {logoApiRows.map((row, index) => (
          <div
            key={row.name}
            className={`grid grid-cols-[52px_1fr_1fr_1fr] items-center rounded-md px-4 py-3 ${
              index === 0 ? "bg-muted" : ""
            }`}
          >
            <div className={`flex h-8 w-8 items-center justify-center rounded-full ${row.color}`}>
              <span
                className={`text-[15px] font-black ${
                  row.name === "Asana" ? "text-[#E65D75]" : "text-primary-foreground"
                }`}
              >
                {row.name.charAt(0)}
              </span>
            </div>
            <span className="text-[15px] font-black text-text-70">{row.name}</span>
            <span className="text-[15px] text-text-70">{row.domain}</span>
            <span className="text-[15px] text-text-70">{row.category}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BrandSearchPreview() {
  return (
    <div className="relative h-full">
      <div className="grid max-w-[300px] grid-cols-3 gap-4">
        {searchGrid.map((item) => (
          <div
            key={`${item.label}-${item.bg}`}
            className={`flex h-64 max-h-[64px] items-center justify-center rounded-md ${item.bg} ${item.fg} text-[20px] font-black`}
          >
            {item.label}
          </div>
        ))}
      </div>

      <div className="absolute left-[42%] top-0 w-[320px] overflow-hidden rounded-t-lg border border-border-interactive bg-card shadow-2xl shadow-shadow-color/20">
        <div className="flex h-14 items-center gap-3 border-b border-border-subtle px-4">
          <Search className="h-5 w-5 text-text-70" />
          <span className="text-[15px] text-text-100">w</span>
          <span className="h-5 w-px bg-text-70" />
        </div>

        <div>
          {searchResults.map((result, index) => (
            <div
              key={result.name}
              className={`flex items-center gap-4 px-4 py-4 ${index === 0 ? "bg-muted" : ""}`}
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-md ${result.bg} ${
                  result.bg === "bg-card" ? "text-foreground" : "text-primary-foreground"
                } text-[16px] font-black`}
              >
                {result.label}
              </div>
              <div>
                <div className="text-[15px] font-black text-text-100">{result.name}</div>
                <div className="text-[14px] text-text-70">{result.domain}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FinalCtaBlock() {
  return (
    <div className="relative left-1/2 mt-24 min-h-[498px] w-screen -translate-x-1/2 overflow-hidden sm:min-h-[520px]">
      <div className="absolute inset-0 bg-background" />
      <svg
        className="absolute inset-x-0 bottom-0 h-[255px] w-full sm:h-full"
        viewBox="0 0 1600 520"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="brand-api-final-cta-glow" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="color-mix(in srgb, var(--foreground) 0%, transparent)" />
            <stop offset="42%" stopColor="color-mix(in srgb, var(--foreground) 5%, transparent)" />
            <stop offset="72%" stopColor="color-mix(in srgb, var(--foreground) 14%, transparent)" />
            <stop offset="100%" stopColor="color-mix(in srgb, var(--foreground) 18%, transparent)" />
          </linearGradient>
        </defs>
        <path
          d="M0 332 C420 512 1180 512 1600 332 L1600 0 L0 0 Z"
          fill="url(#brand-api-final-cta-glow)"
        />
      </svg>
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-background via-background/95 to-transparent" />
      <div className="relative z-10 flex min-h-[498px] flex-col items-center px-7 pt-[102px] text-center sm:min-h-[430px] sm:justify-center sm:px-4 sm:pt-20">
        <h2 className="max-w-[680px] bg-gradient-to-b from-foreground via-text-100 to-text-70 bg-clip-text text-[31px] font-black leading-[1.28] tracking-[-0.04em] text-transparent drop-shadow-[0_0_22px_color-mix(in_srgb,var(--foreground)_36%,transparent)] sm:text-[48px]">
          Ready to power your
          <br />
          product with brand data?
        </h2>

        <div className="mt-9 flex w-full flex-col items-center justify-center gap-6 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-4">
          <Link
            href="/signin"
            className="inline-flex h-12 w-full min-w-0 items-center justify-center gap-2 rounded-full bg-syntax-blue px-4 text-[16px] font-black text-primary-foreground transition-colors duration-150 hover:brightness-110 sm:h-10 sm:w-auto sm:px-5 sm:text-[15px]"
          >
            Start building
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-primary-foreground/20 text-[12px] font-black">
              R
            </span>
          </Link>

          <a
            href={DOCS_URL}
            className="inline-flex h-12 w-full min-w-0 items-center justify-center gap-3 rounded-full border-2 border-border-interactive px-4 text-[16px] font-black text-text-100 transition-colors duration-150 hover:border-accent-volt/70 sm:h-10 sm:w-auto sm:px-5 sm:text-[15px]"
          >
            Read the docs
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function BrandApiOtherProductsSection() {
  return (
    <section className="bg-background px-4 pt-20 sm:px-6 lg:pt-24">
      <div className="mx-auto max-w-[1160px]">
        <p className="mb-4 text-[14px] font-black uppercase tracking-wide text-accent-volt">
          Also from Brand API
        </p>
        <h2 className="text-[40px] font-black leading-tight text-text-100 sm:text-[48px]">
          Discover other products
        </h2>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <CardShell
            title="Logo API"
            subtitle="Instantly add brand logos to your app"
            href="/logo-api"
          >
            <LogoApiPreview />
          </CardShell>

          <CardShell title="Brand Search API" subtitle="Autocomplete brand names" href="/reference">
            <BrandSearchPreview />
          </CardShell>
        </div>

        <FinalCtaBlock />
      </div>
    </section>
  );
}
