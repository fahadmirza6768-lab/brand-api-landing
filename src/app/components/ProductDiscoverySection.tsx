import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight, MapPin, Search, UsersRound } from "lucide-react";
import { DASHBOARD_URL, DOCS_URL } from "@/lib/site";

type ProductCardVariant = "brand-api" | "logo-api" | "brand-search";

type ProductCard = {
  title: string;
  subtitle: string;
  href: string;
  variant: ProductCardVariant;
};

type ProductDiscoverySectionProps = {
  eyebrow?: string;
  title?: string;
  products: ProductCard[];
  ctaTitle?: ReactNode;
  ctaPrimaryLabel?: string;
  ctaSecondaryLabel?: string;
};

const logoApiRows = [
  { name: "Cashapp", domain: "cash.app", category: "Finance", color: "bg-[#00D632]" },
  { name: "Oscar", domain: "hioscar.com", category: "Health", color: "bg-[#564CFF]" },
  { name: "Asana", domain: "asana.com", category: "Productivity", color: "bg-white" },
] as const;

const searchGrid = [
  { label: "S", bg: "bg-[#1DB954]", fg: "text-[#0F3D24]" },
  { label: "S", bg: "bg-[#2B6D51]", fg: "text-white" },
  { label: "P", bg: "bg-[#253D63]", fg: "text-[#4FA3FF]" },
  { label: "N", bg: "bg-black", fg: "text-white" },
  { label: "LEGO", bg: "bg-[#C12A20]", fg: "text-[#F5CA29]" },
  { label: "A", bg: "bg-[#E6E6E6]", fg: "text-bg-page" },
  { label: "intel", bg: "bg-[#0B7892]", fg: "text-white" },
  { label: "SAMSUNG", bg: "bg-black", fg: "text-text-70" },
  { label: "DELL", bg: "bg-[#C7CDD4]", fg: "text-[#2572A7]" },
] as const;

const searchResults = [
  { name: "Whatsapp", domain: "whatsapp.com", bg: "bg-[#25D366]", label: "W" },
  { name: "Webflow", domain: "webflow.com", bg: "bg-[#146EF5]", label: "W" },
  { name: "Wikipedia", domain: "wikipedia.com", bg: "bg-white", label: "W" },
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
      className="group relative overflow-hidden rounded-lg border border-border-subtle bg-bg-surface-1 p-5 hover:border-border-interactive"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-[22px] font-black text-text-100">{title}</h3>
          <p className="mt-2 text-[15px] text-text-70">{subtitle}</p>
        </div>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20 text-text-100 transition-colors duration-150 group-hover:bg-accent-volt group-hover:text-bg-page">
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
    <div className="relative h-full rounded-t-lg border border-border-interactive bg-[#1D1D1D] p-4">
      <div className="mb-7 flex items-center justify-between border-b border-border-subtle pb-5">
        <div className="flex items-center gap-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-text-70">
            L
          </div>
          <div className="h-3 w-24 rounded-full bg-white/[0.07]" />
        </div>
        <div className="h-6 w-20 rounded-full bg-white/[0.07]" />
      </div>

      <div className="mb-5 grid grid-cols-3 gap-8 px-28">
        <div className="h-3 rounded-full bg-white/[0.07]" />
        <div className="h-3 rounded-full bg-white/[0.07]" />
        <div className="h-3 rounded-full bg-white/[0.07]" />
      </div>

      <div className="space-y-4">
        {logoApiRows.map((row, index) => (
          <div
            key={row.name}
            className={`grid grid-cols-[52px_1fr_1fr_1fr] items-center rounded-md px-4 py-3 ${
              index === 0 ? "bg-white/[0.07]" : ""
            }`}
          >
            <div className={`flex h-8 w-8 items-center justify-center rounded-full ${row.color}`}>
              <span
                className={`text-[15px] font-black ${
                  row.name === "Asana" ? "text-[#E65D75]" : "text-white"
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

function BrandApiPreview() {
  return (
    <div className="relative h-full overflow-hidden rounded-t-lg bg-[#171717]">
      <div className="absolute bottom-0 left-0 top-5 w-[52%] bg-[#0B0D12] p-4 font-mono text-[11px] leading-5 text-syntax-blue">
        <div className="text-text-70">1 &#123;</div>
        <div className="pl-4">&quot;id&quot;: &quot;id0-D_upf6&quot;,</div>
        <div className="pl-4">&quot;name&quot;: &quot;Epidemic Sound&quot;,</div>
        <div className="pl-4">&quot;domain&quot;: &quot;epidemicsound.com&quot;,</div>
        <div className="pl-4">&quot;claimed&quot;: false,</div>
        <div className="pl-4">&quot;links&quot;: [</div>
        <div className="pl-8">&#123; &quot;name&quot;: &quot;youtube&quot; &#125;</div>
        <div className="pl-4">]</div>
        <div className="text-text-70">&#125;</div>
      </div>

      <div className="absolute right-0 top-0 h-20 w-[62%] bg-[#29B7F4]">
        <div className="absolute left-6 top-4 text-[22px] font-black leading-5 text-bg-page">
          We bring
          <br />
          the sound.
        </div>
      </div>

      <div className="absolute bottom-0 right-0 top-14 w-[62%] rounded-tl-lg bg-[#232323] p-5 shadow-2xl">
        <div className="-mt-9 mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white text-bg-page">
          <span className="h-8 w-8 rounded-br-2xl rounded-tl-2xl bg-bg-page" />
        </div>
        <h4 className="text-[22px] font-black text-text-100">Epidemic Sound</h4>
        <p className="mt-3 max-w-[250px] text-[12px] leading-5 text-text-70">
          Unlock more magic with music, sound effects, and soundtracking tools.
        </p>
        <div className="mt-5 grid grid-cols-2 gap-3 text-[11px] text-text-70">
          <span className="flex items-center gap-2">
            <MapPin className="h-3 w-3" />
            Stockholm, SE
          </span>
          <span>2009</span>
          <span>Privately Held</span>
          <span className="flex items-center gap-2">
            <UsersRound className="h-3 w-3" />
            201-500
          </span>
        </div>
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

      <div className="absolute left-[42%] top-0 w-[320px] overflow-hidden rounded-t-lg border border-border-interactive bg-[#202020] shadow-2xl">
        <div className="flex h-14 items-center gap-3 border-b border-border-subtle px-4">
          <Search className="h-5 w-5 text-text-70" />
          <span className="text-[15px] text-text-100">w</span>
          <span className="h-5 w-px bg-text-70" />
        </div>

        <div>
          {searchResults.map((result, index) => (
            <div
              key={result.name}
              className={`flex items-center gap-4 px-4 py-4 ${index === 0 ? "bg-white/[0.06]" : ""}`}
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-md ${result.bg} ${
                  result.bg === "bg-white" ? "text-bg-page" : "text-white"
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

function CardPreview({ variant }: { variant: ProductCardVariant }) {
  if (variant === "brand-api") {
    return <BrandApiPreview />;
  }

  if (variant === "logo-api") {
    return <LogoApiPreview />;
  }

  return <BrandSearchPreview />;
}

function FinalCtaBlock({
  title,
  primaryLabel,
  secondaryLabel,
}: {
  title: ReactNode;
  primaryLabel: string;
  secondaryLabel: string;
}) {
  return (
    <div className="relative left-1/2 mt-24 min-h-[498px] w-screen -translate-x-1/2 overflow-hidden sm:min-h-[520px]">
      <div className="absolute inset-0 bg-bg-page" />
      <svg
        className="absolute inset-x-0 bottom-0 h-[255px] w-full sm:h-full"
        viewBox="0 0 1600 520"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="product-discovery-final-cta-glow" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="42%" stopColor="rgba(255,255,255,0.045)" />
            <stop offset="72%" stopColor="rgba(255,255,255,0.14)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.18)" />
          </linearGradient>
        </defs>
        <path
          d="M0 332 C420 512 1180 512 1600 332 L1600 0 L0 0 Z"
          fill="url(#product-discovery-final-cta-glow)"
        />
      </svg>
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-bg-page via-bg-page/95 to-transparent" />
      <div className="relative z-10 flex min-h-[498px] flex-col items-center px-7 pt-[102px] text-center sm:min-h-[430px] sm:justify-center sm:px-4 sm:pt-20">
        <h2 className="max-w-[680px] bg-gradient-to-b from-white via-text-100 to-text-70 bg-clip-text text-[31px] font-black leading-[1.28] tracking-[-0.04em] text-transparent drop-shadow-[0_0_22px_rgba(236,238,242,0.48)] sm:text-[48px]">
          {title}
        </h2>

        <div className="mt-9 flex w-full flex-col items-center justify-center gap-6 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-4">
          <a
            href={DASHBOARD_URL}
            className="inline-flex h-12 w-full min-w-0 items-center justify-center gap-2 rounded-full bg-[#0A8DFF] px-4 text-[16px] font-black text-white transition-colors duration-150 hover:brightness-110 sm:h-10 sm:w-auto sm:px-5 sm:text-[15px]"
          >
            {primaryLabel}
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-white/20 text-[12px] font-black">
              R
            </span>
          </a>

          <a
            href={DOCS_URL}
            className="inline-flex h-12 w-full min-w-0 items-center justify-center gap-3 rounded-full border-2 border-border-interactive px-4 text-[16px] font-black text-text-100 transition-colors duration-150 hover:border-accent-volt/70 sm:h-10 sm:w-auto sm:px-5 sm:text-[15px]"
          >
            {secondaryLabel}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function ProductDiscoverySection({
  eyebrow = "Also from Brandfetch",
  title = "Discover other products",
  products,
  ctaTitle = (
    <>
      Ready to power your
      <br />
      product with brand data?
    </>
  ),
  ctaPrimaryLabel = "Start building",
  ctaSecondaryLabel = "Read the docs",
}: ProductDiscoverySectionProps) {
  return (
    <section className="bg-bg-page px-4 pt-20 sm:px-6 lg:pt-24">
      <div className="mx-auto max-w-[1160px]">
        <p className="mb-4 text-[14px] font-black uppercase tracking-wide text-[#A78BFA]">
          {eyebrow}
        </p>
        <h2 className="bg-gradient-to-b from-text-100 via-text-100 to-text-70 bg-clip-text text-[40px] font-black leading-tight text-transparent sm:text-[48px]">
          {title}
        </h2>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {products.map((product) => (
            <CardShell
              key={product.title}
              title={product.title}
              subtitle={product.subtitle}
              href={product.href}
            >
              <CardPreview variant={product.variant} />
            </CardShell>
          ))}
        </div>

        <FinalCtaBlock
          title={ctaTitle}
          primaryLabel={ctaPrimaryLabel}
          secondaryLabel={ctaSecondaryLabel}
        />
      </div>
    </section>
  );
}
