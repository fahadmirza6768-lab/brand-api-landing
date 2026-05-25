"use client";

import { type ReactNode, useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  Award,
  BriefcaseBusiness,
  Calendar,
  ChevronDown,
  Droplet,
  ExternalLink,
  FileText,
  Globe,
  ImageIcon,
  Layers,
  Link2,
  List,
  Loader2,
  MapPin,
  Search,
  Tag,
  Type,
  UsersRound,
} from "lucide-react";
import { motion } from "framer-motion";
import { API_ENDPOINTS } from "@/services/auth.endpoints";
import { Footer } from "../components/Footer";
import { Navigation } from "../components/Navigation";

type BrandApiData = Record<string, unknown>;
type BrandLookupState = {
  data: BrandApiData | null;
  error: string | null;
  loading: boolean;
  requestedUrl: string;
};
type BrandColor = {
  name: string;
  hex: string;
};
type BrandFont = {
  name: string;
  role: string;
};
type BrandVisualAsset = {
  label: string;
  src: string;
  background?: string;
};
type BrandMetric = {
  label: string;
  value: string;
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "";
const BRAND_FETCH_ENDPOINT = API_ENDPOINTS.brandPublic.fetch;
const BRAND_FETCH_URL = `${API_BASE_URL}${BRAND_FETCH_ENDPOINT}`;
const emptyLookupState: BrandLookupState = {
  data: null,
  error: null,
  loading: false,
  requestedUrl: "",
};
const suggestedBrands = [
  { name: "Linear", domain: "linear.app" },
  { name: "Vanta", domain: "vanta.com" },
  { name: "Canva", domain: "canva.com" },
  { name: "Stripe", domain: "stripe.com" },
  { name: "Figma", domain: "figma.com" },
  { name: "Claude", domain: "claude.ai" },
];

function isRecord(value: unknown): value is BrandApiData {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getNestedValue(source: BrandApiData | null, path: string[]) {
  let current: unknown = source;

  for (const key of path) {
    if (!isRecord(current)) {
      return undefined;
    }

    current = current[key];
  }

  return current;
}

function getStringValue(value: unknown): string | undefined {
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed || undefined;
  }

  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }

  if (Array.isArray(value)) {
    for (const item of value) {
      const stringValue = getStringValue(item);

      if (stringValue) {
        return stringValue;
      }
    }
  }

  if (isRecord(value)) {
    const locationParts = ["city", "state", "region", "country"]
      .map((key) => value[key])
      .filter((item): item is string => typeof item === "string" && item.trim().length > 0);

    if (locationParts.length) {
      return Array.from(new Set(locationParts)).join(", ");
    }

    for (const key of ["name", "title", "label", "value", "hex", "url", "src", "domain"]) {
      const stringValue = getStringValue(value[key]);

      if (stringValue) {
        return stringValue;
      }
    }
  }

  return undefined;
}

function getStringFromPaths(source: BrandApiData | null, paths: string[][]) {
  for (const path of paths) {
    const stringValue = getStringValue(getNestedValue(source, path));

    if (stringValue) {
      return stringValue;
    }
  }

  return undefined;
}

function getListFromPaths(source: BrandApiData | null, paths: string[][]) {
  for (const path of paths) {
    const value = getNestedValue(source, path);

    if (Array.isArray(value)) {
      return value;
    }

    if (value !== undefined && value !== null) {
      return [value];
    }
  }

  return [];
}

function formatTitle(value: string) {
  return value
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function normalizeLookupValue(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/.*$/, "");
}

function buildLookupUrl(value: string) {
  const trimmed = value.trim();

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  const normalized = normalizeLookupValue(trimmed);

  if (!normalized) {
    return "";
  }

  if (/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(normalized)) {
    return `https://${normalized}/`;
  }

  const slug = normalized.replace(/[^a-z0-9]+/g, "");

  return slug ? `https://${slug}.com/` : "";
}

function unwrapBrandData(apiData: BrandApiData | null) {
  if (!apiData) {
    return null;
  }

  const data = isRecord(apiData.data) ? apiData.data : null;
  const brand = isRecord(apiData.brand) ? apiData.brand : null;
  const dataBrand = data && isRecord(data.brand) ? data.brand : null;
  const result = isRecord(apiData.result) ? apiData.result : null;

  return dataBrand ?? brand ?? data ?? result ?? apiData;
}

function normalizeColor(value: string) {
  const trimmed = value.trim();

  if (/^[0-9a-f]{3,8}$/i.test(trimmed)) {
    return `#${trimmed}`;
  }

  return trimmed;
}

function extractColors(source: BrandApiData | null): BrandColor[] {
  const colors = getListFromPaths(source, [["colors"], ["brandColors"], ["brandLogoColors"]])
    .map((item, index) => {
      if (isRecord(item)) {
        const hex = getStringFromPaths(item, [["hex"], ["color"], ["value"]]);

        if (!hex) {
          return null;
        }

        return {
          name:
            getStringFromPaths(item, [["name"], ["type"], ["label"]]) ??
            `Color ${index + 1}`,
          hex: normalizeColor(hex),
        };
      }

      const hex = getStringValue(item);

      return hex
        ? {
            name: `Color ${index + 1}`,
            hex: normalizeColor(hex),
          }
        : null;
    })
    .filter((item): item is BrandColor => Boolean(item));

  const uniqueColors = new Map<string, BrandColor>();

  colors.forEach((color) => {
    uniqueColors.set(color.hex.toLowerCase(), {
      name: formatTitle(color.name),
      hex: color.hex,
    });
  });

  return Array.from(uniqueColors.values()).slice(0, 8);
}

function collectImageSources(value: unknown, output: BrandVisualAsset[], fallbackLabel = "Asset") {
  if (typeof value === "string" && /^https?:\/\//i.test(value)) {
    output.push({ label: fallbackLabel, src: value });
    return;
  }

  if (!isRecord(value)) {
    return;
  }

  const labelParts = [
    getStringValue(value.theme),
    getStringValue(value.type),
    getStringValue(value.name),
    getStringValue(value.label),
  ].filter((item): item is string => Boolean(item));
  const label = labelParts.length ? formatTitle(Array.from(new Set(labelParts)).join(" ")) : fallbackLabel;

  for (const key of ["src", "url", "image", "logo"]) {
    const src = value[key];

    if (typeof src === "string" && /^https?:\/\//i.test(src)) {
      output.push({
        label,
        src,
        background: getStringValue(value.background),
      });
    }
  }

  for (const key of ["formats", "assets", "sources", "images"]) {
    const nested = value[key];

    if (Array.isArray(nested)) {
      nested.forEach((item) => collectImageSources(item, output, label));
    }
  }
}

function extractVisualAssets(source: BrandApiData | null, paths: string[][], fallbackLabel: string) {
  const output: BrandVisualAsset[] = [];

  paths.forEach((path) => {
    getListFromPaths(source, [path]).forEach((item) => collectImageSources(item, output, fallbackLabel));
  });

  const uniqueAssets = new Map<string, BrandVisualAsset>();

  output.forEach((asset) => {
    uniqueAssets.set(asset.src, asset);
  });

  return Array.from(uniqueAssets.values());
}

function extractFonts(source: BrandApiData | null): BrandFont[] {
  return getListFromPaths(source, [["fonts"]])
    .map((item, index) => {
      if (isRecord(item)) {
        const name = getStringFromPaths(item, [["name"], ["title"], ["family"], ["value"]]);

        if (!name) {
          return null;
        }

        return {
          name,
          role: formatTitle(getStringFromPaths(item, [["type"], ["role"], ["label"]]) ?? `Font ${index + 1}`),
        };
      }

      const name = getStringValue(item);

      return name
        ? {
            name,
            role: `Font ${index + 1}`,
          }
        : null;
    })
    .filter((item): item is BrandFont => Boolean(item))
    .slice(0, 4);
}

function formatScore(value: unknown) {
  if (typeof value === "number") {
    const score = value <= 1 ? value * 100 : value;

    return `${Math.round(score)}%`;
  }

  const stringValue = getStringValue(value);

  if (!stringValue) {
    return undefined;
  }

  const parsed = Number(stringValue);

  if (!Number.isNaN(parsed)) {
    return formatScore(parsed);
  }

  return stringValue;
}

function getFirstArrayValue(source: BrandApiData | null, paths: string[][]) {
  for (const path of paths) {
    const value = getNestedValue(source, path);

    if (Array.isArray(value)) {
      const stringValue = getStringValue(value[0]);

      if (stringValue) {
        return stringValue;
      }
    }

    const stringValue = getStringValue(value);

    if (stringValue) {
      return stringValue;
    }
  }

  return undefined;
}

function buildProfile(data: BrandApiData | null) {
  const source = unwrapBrandData(data);
  const logoAssets = extractVisualAssets(source, [["logos"], ["logo"], ["icon"]], "Logo");
  const imageAssets = extractVisualAssets(source, [["images"], ["banner"], ["cover"], ["coverImage"]], "Image");
  const colors = extractColors(source);
  const fonts = extractFonts(source);
  const domain = getStringFromPaths(source, [["domain"], ["website"], ["url"]]);
  const description = getStringFromPaths(source, [["description"], ["summary"]]);
  const longDescription = getStringFromPaths(source, [["longDescription"], ["company", "description"]]);

  return {
    name: getStringFromPaths(source, [["name"], ["title"]]),
    id: getStringFromPaths(source, [["id"], ["brandId"], ["urn"]]),
    domain,
    description,
    longDescription,
    category: getStringFromPaths(source, [["category"], ["industry"], ["company", "industries"]]),
    founded: getStringFromPaths(source, [["company", "foundedYear"], ["foundedYear"], ["founded"]]),
    location: getStringFromPaths(source, [["company", "location"], ["location"], ["headquarters"]]),
    employees: getStringFromPaths(source, [["company", "employees"], ["employees"], ["employeeCount"]]),
    companyKind: getStringFromPaths(source, [["company", "kind"], ["kind"], ["companyType"]]),
    qualityScore: formatScore(getNestedValue(source, ["qualityScore"])),
    ticker: getFirstArrayValue(source, [
      ["company", "financialIdentifiers", "ticker"],
      ["financialIdentifiers", "ticker"],
      ["ticker"],
    ]),
    isin: getFirstArrayValue(source, [
      ["company", "financialIdentifiers", "isin"],
      ["financialIdentifiers", "isin"],
      ["isin"],
    ]),
    crypto: getFirstArrayValue(source, [["crypto"], ["cryptoSymbol"], ["symbol"]]),
    logo: logoAssets[0]?.src,
    logoAssets,
    imageAssets,
    colors,
    fonts,
    links: getListFromPaths(source, [["links"], ["socials"]])
      .map((item) => {
        if (!isRecord(item)) {
          return null;
        }

        const url = getStringFromPaths(item, [["url"], ["href"], ["link"]]);

        if (!url) {
          return null;
        }

        return {
          label: getStringFromPaths(item, [["name"], ["type"], ["platform"], ["label"]]) ?? "Link",
          url,
        };
      })
      .filter((item): item is { label: string; url: string } => Boolean(item))
      .slice(0, 4),
  };
}

type BrandProfile = ReturnType<typeof buildProfile>;

function TypeBadge({ children }: { children: string }) {
  return (
    <span className="ml-3 inline-flex rounded bg-muted px-2 py-1 align-middle font-mono text-xs font-semibold text-text-100">
      {children}
    </span>
  );
}

function LearnMoreLink() {
  return (
    <a
      href="/reference"
      className="inline-flex items-center gap-2 text-sm font-bold text-text-100 transition-colors hover:text-accent-volt"
    >
      Learn more
      <ExternalLink className="h-3.5 w-3.5" />
    </a>
  );
}

function SectionHeading({
  title,
  type,
  children,
}: {
  title: string;
  type: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-5">
      <div>
        <h2 className="text-xl font-black text-text-100 sm:text-2xl">
          {title}
          <TypeBadge>{type}</TypeBadge>
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-text-100">{children}</p>
      </div>
      <div className="hidden shrink-0 pt-1 sm:block">
        <LearnMoreLink />
      </div>
    </div>
  );
}

function SidebarGroup({
  title,
  items,
}: {
  title: string;
  items: Array<{ label: string; icon: typeof Layers; active?: boolean }>;
}) {
  return (
    <div className="mb-8">
      <div className="mb-3 flex items-center justify-between text-sm font-black text-text-100">
        <span>{title}</span>
        <ChevronDown className="h-4 w-4" />
      </div>
      <div className="space-y-2">
        {items.map(({ label, icon: Icon, active }) => (
          <a
            key={label}
            href={`#${label.toLowerCase().replace(/\s+/g, "-")}`}
            className={`flex h-11 items-center gap-3 rounded-lg border px-4 text-sm transition-colors ${
              active
                ? "border-border-interactive bg-muted font-black text-text-100"
                : "border-transparent text-text-70 hover:bg-muted hover:text-text-100"
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </a>
        ))}
      </div>
    </div>
  );
}

function VisualAssetTile({ asset }: { asset: BrandVisualAsset }) {
  return (
    <div className="relative flex aspect-[1.6] items-center justify-center overflow-hidden rounded-lg border border-border bg-muted p-8">
      <img
        src={asset.src}
        alt={asset.label}
        className="max-h-[62%] max-w-[74%] object-contain"
      />
      <span className="absolute bottom-3 left-3 text-xs text-muted-foreground">{asset.label}</span>
    </div>
  );
}

function EmptyPanel({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-muted/50 px-4 py-5 text-sm text-text-70">
      {children}
    </div>
  );
}

function BrandVisualsPanel({ profile }: { profile: BrandProfile }) {
  const logoAssets = profile.logoAssets.slice(0, 6);
  const imageAsset = profile.imageAssets[0];

  return (
    <section
      id="logos"
      className="overflow-hidden rounded-lg border border-border bg-card"
    >
      <div className="border-b border-border-subtle px-5 py-5 text-sm font-black uppercase text-text-100">
        Brand visuals
      </div>

      <div className="space-y-16 p-5 sm:p-6">
        <div>
          <SectionHeading title="Logos" type="object[]">
            Brand logos in multiple formats and variations.
            <br />
            Includes light, dark, and color themes in any formats, ready for any use case.
          </SectionHeading>

          <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {logoAssets.length ? (
              logoAssets.map((asset) => <VisualAssetTile key={asset.src} asset={asset} />)
            ) : (
              <EmptyPanel>No logo assets returned for this brand.</EmptyPanel>
            )}
          </div>
        </div>

        <div id="colors">
          <SectionHeading title="Colors" type="object[]">
            Brand color palettes including primary, accent, light, and dark variants.
            <br />
            Available in HEX code.
          </SectionHeading>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {profile.colors.length ? (
              profile.colors.map((color) => (
                <div key={color.hex} className="flex items-center gap-4">
                  <span
                    className="h-16 w-16 shrink-0 rounded-xl border border-border"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span>
                    <span className="block font-black text-text-100">{color.name}</span>
                    <span className="mt-1 block text-sm text-text-100">{color.hex}</span>
                  </span>
                </div>
              ))
            ) : (
              <EmptyPanel>No color palette returned for this brand.</EmptyPanel>
            )}
          </div>
        </div>

        <div id="fonts">
          <SectionHeading title="Fonts" type="object[]">
            Official brand typefaces for heading / title and body.
          </SectionHeading>

          <div className="mt-6 grid gap-7 sm:grid-cols-2">
            {profile.fonts.length ? (
              profile.fonts.map((font, index) => (
                <div key={`${font.name}-${index}`} className="flex items-center gap-4">
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-border bg-muted text-2xl text-text-100">
                    Aa
                  </span>
                  <span>
                    <span className="block font-black text-text-100">{font.name}</span>
                    <span className="mt-1 block text-sm text-text-100">{font.role}</span>
                  </span>
                </div>
              ))
            ) : (
              <EmptyPanel>No font data returned for this brand.</EmptyPanel>
            )}
          </div>
        </div>

        <div id="images">
          <SectionHeading title="Images" type="object[]">
            Brand images in multiple formats.
          </SectionHeading>

          <div className="mt-6 overflow-hidden rounded-lg border border-border bg-muted/50">
            {imageAsset ? (
              <img
                src={imageAsset.src}
                alt={imageAsset.label}
                className="h-56 w-full object-cover"
              />
            ) : (
              <div
                className="h-56 w-full"
                style={{
                  background: profile.colors.length
                    ? `linear-gradient(135deg, ${profile.colors.map((color) => color.hex).join(", ")})`
                    : "linear-gradient(135deg, var(--primary), var(--syntax-blue), var(--status-green))",
                }}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function MetricStrip({ metrics }: { metrics: BrandMetric[] }) {
  return (
    <div className="grid overflow-hidden rounded-lg border border-border bg-muted/70 sm:grid-cols-2 lg:grid-cols-5">
      {metrics.map((metric) => (
        <div key={metric.label} className="border-border p-4 lg:border-r last:border-r-0">
          <p className="text-sm text-text-70">{metric.label}</p>
          <p className="mt-5 break-words text-base font-semibold text-text-100">{metric.value}</p>
        </div>
      ))}
    </div>
  );
}

function HighlightValue({
  icon: Icon,
  children,
}: {
  icon: typeof Award;
  children: ReactNode;
}) {
  return (
    <div className="mt-6 flex items-start gap-4 rounded-lg border border-primary/40 bg-muted/70 p-5 text-base text-text-100">
      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-text-70" />
      <span className="leading-7">{children}</span>
    </div>
  );
}

function FirmographicsPanel({ profile }: { profile: BrandProfile }) {
  const metrics: BrandMetric[] = [
    { label: "Domain", value: profile.domain ?? "N/A" },
    { label: "Brand ID", value: profile.id ?? "N/A" },
    { label: "Stock/ETF Ticker", value: profile.ticker ?? "N/A" },
    { label: "ISIN", value: profile.isin ?? "N/A" },
    { label: "Crypto Symbol", value: profile.crypto ?? "N/A" },
  ];
  const industries = profile.category ?? "N/A";
  const links = profile.links.length
    ? profile.links.map((link) => link.label).join(", ")
    : "N/A";

  return (
    <section
      id="identifier"
      className="overflow-hidden rounded-lg border border-border bg-card"
    >
      <div className="border-b border-border-subtle px-5 py-5 text-sm font-black uppercase text-text-100">
        Firmographics
      </div>

      <div className="space-y-16 p-5 sm:p-6">
        <div>
          <SectionHeading title="Identifier" type="object">
            Unique company identifiers to retrieve brand data.
            <br />
            Accepted formats including domain, Brand ID, stock or ETF ticker, ISIN, or crypto symbol.
          </SectionHeading>
          <div className="mt-6">
            <MetricStrip metrics={metrics} />
          </div>
        </div>

        <div id="quality-score">
          <SectionHeading title="Quality score" type="number">
            Score between 0-1 which indicates the quality of the data for the given brand.
            <br />
            Useful when you don&apos;t want to show lower quality brands to your users.
          </SectionHeading>
          <HighlightValue icon={Award}>{profile.qualityScore ?? "N/A"}</HighlightValue>
        </div>

        <div id="description">
          <SectionHeading title="Description" type="string | null">
            Short company description (150-300 characters) summarizing business focus and offerings.
          </SectionHeading>
          <HighlightValue icon={List}>{profile.description ?? "N/A"}</HighlightValue>
        </div>

        <div id="long-description">
          <SectionHeading title="Long description" type="string | null">
            Detailed company description for richer profiles and account pages.
          </SectionHeading>
          <HighlightValue icon={FileText}>
            {profile.longDescription ?? profile.description ?? "N/A"}
          </HighlightValue>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {[
            { id: "industries", label: "Industries", icon: Tag, value: industries },
            { id: "company-size", label: "Company size", icon: UsersRound, value: profile.employees ?? "N/A" },
            { id: "founded-year", label: "Founded year", icon: Calendar, value: profile.founded ?? "N/A" },
            { id: "company-kind", label: "Company kind", icon: BriefcaseBusiness, value: profile.companyKind ?? "N/A" },
            { id: "company-location", label: "Company location", icon: MapPin, value: profile.location ?? "N/A" },
            { id: "social-links", label: "Social links", icon: Link2, value: links },
          ].map((item) => (
            <div key={item.id} id={item.id} className="rounded-lg border border-border bg-muted/50 p-5">
              <div className="flex items-center gap-3 text-lg font-black text-text-100">
                <item.icon className="h-5 w-5 text-text-70" />
                {item.label}
              </div>
              <p className="mt-4 text-sm leading-6 text-text-100">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandDataResult({
  profile,
  loading,
  error,
}: {
  profile: BrandProfile;
  loading: boolean;
  error: string | null;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="border-t border-border bg-background px-4 py-10 sm:px-6"
    >
      <div className="mx-auto max-w-[1360px]">
          <div className="mb-10 flex flex-col gap-5 border-b border-border-subtle pb-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-muted p-2">
              {profile.logo ? (
                <img
                  src={profile.logo}
                  alt={`${profile.name ?? profile.domain ?? "Brand"} logo`}
                  className="h-full w-full object-contain"
                />
              ) : (
                <span className="text-xl font-black text-text-100">
                  {(profile.name ?? profile.domain ?? "?").charAt(0)}
                </span>
              )}
            </div>
            <div className="min-w-0">
              <h2 className="truncate text-lg font-black text-text-100">
                {profile.name ?? "Brand"}
              </h2>
              <p className="mt-1 truncate text-sm text-text-100">{profile.domain ?? "N/A"}</p>
            </div>
          </div>

          <a
            href="/reference"
            className="hidden h-10 shrink-0 items-center gap-2 rounded-full border border-border-interactive px-5 text-sm font-black text-text-100 transition-colors hover:border-accent-volt hover:text-accent-volt sm:inline-flex"
          >
            View docs
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        {(loading || error) && (
          <div
            className={`mb-6 flex items-start gap-3 rounded-lg border px-4 py-3 text-sm ${
              error
                ? "border-destructive/20 bg-destructive/10 text-destructive"
                : "border-border bg-muted text-text-70"
            }`}
          >
            {error ? (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
            ) : (
              <Loader2 className="mt-0.5 h-5 w-5 shrink-0 animate-spin" />
            )}
            <span>{error ?? "Fetching live brand data..."}</span>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <div className="sticky top-24 max-h-[calc(100dvh-6rem)] overflow-y-auto pr-2">
              <SidebarGroup
                title="Brand visuals"
                items={[
                  { label: "Logos", icon: Layers, active: true },
                  { label: "Colors", icon: Droplet },
                  { label: "Fonts", icon: Type },
                  { label: "Images", icon: ImageIcon },
                ]}
              />
              <SidebarGroup
                title="Firmographics"
                items={[
                  { label: "Identifier", icon: Globe, active: true },
                  { label: "Quality score", icon: Award },
                  { label: "Description", icon: List },
                  { label: "Long description", icon: FileText },
                  { label: "Industries", icon: Tag },
                  { label: "Company size", icon: UsersRound },
                  { label: "Founded year", icon: Calendar },
                  { label: "Company kind", icon: BriefcaseBusiness },
                  { label: "Company location", icon: MapPin },
                  { label: "Social links", icon: Link2 },
                ]}
              />
            </div>
          </aside>

          <div className="space-y-14">
            <BrandVisualsPanel profile={profile} />
            <FirmographicsPanel profile={profile} />
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export default function PlaygroundPage() {
  const [domain, setDomain] = useState("");
  const [focused, setFocused] = useState(false);
  const [lookupState, setLookupState] = useState<BrandLookupState>(emptyLookupState);
  const profile = useMemo(() => buildProfile(lookupState.data), [lookupState.data]);

  useEffect(() => {
    const lookupUrl = buildLookupUrl(domain);

    if (!normalizeLookupValue(domain)) {
      setLookupState(emptyLookupState);
      return;
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(async () => {
      if (!lookupUrl) {
        setLookupState({
          ...emptyLookupState,
          error: "Enter a brand name or domain to search",
        });
        return;
      }

      setLookupState({
        data: null,
        error: null,
        loading: true,
        requestedUrl: lookupUrl,
      });

      try {
        const response = await fetch(BRAND_FETCH_URL, {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            url: lookupUrl,
            logo: false,
          }),
          signal: controller.signal,
        });
        const text = await response.text();
        const json = text ? (JSON.parse(text) as BrandApiData) : {};

        if (!response.ok) {
          const message =
            getStringFromPaths(json, [["message"], ["error"], ["detail"]]) ??
            `${response.status} ${response.statusText}`;

          throw new Error(message);
        }

        setLookupState({
          data: json,
          error: null,
          loading: false,
          requestedUrl: lookupUrl,
        });
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }

        setLookupState({
          data: null,
          error: error instanceof Error ? error.message : "Unable to fetch brand data",
          loading: false,
          requestedUrl: lookupUrl,
        });
      }
    }, 500);

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [domain]);

  const handleSuggestedBrandClick = (brandDomain: string) => {
    setFocused(false);
    setDomain(brandDomain);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground antialiased">
      <Navigation />

      <main className="pt-20">
        <section className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-32">
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full opacity-10 blur-3xl"
              style={{
                background: "radial-gradient(circle, color-mix(in srgb, var(--primary) 80%, transparent), transparent)",
                animation: "pulse 8s ease-in-out infinite",
              }}
            />
            <div
              className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full opacity-10 blur-3xl"
              style={{
                background: "radial-gradient(circle, color-mix(in srgb, var(--syntax-blue) 80%, transparent), transparent)",
                animation: "pulse 8s ease-in-out 2s infinite",
              }}
            />
          </div>

          <motion.div
            className="relative z-10 mx-auto max-w-[1160px]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1
              className="mb-10 bg-gradient-to-r from-text-100 via-accent-volt to-text-100 bg-clip-text text-center text-4xl font-bold text-transparent sm:mb-16 sm:text-6xl md:text-7xl"
              style={{ fontFamily: "var(--font-geist)", lineHeight: 1.2 }}
            >
              Explore our dataset
            </h1>

            <div className="mx-auto max-w-5xl">
              <div
                className={`relative rounded-2xl border p-6 ${
                  focused
                    ? "border-primary bg-card shadow-lg shadow-primary/10 ring-2 ring-primary/20"
                    : "border-border bg-card shadow-lg shadow-shadow-color/20"
                }`}
              >
                <div className="flex items-center gap-3">
                  <button
                    className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 transition-colors hover:border-border-interactive hover:bg-muted"
                    aria-label="Domain lookup"
                    type="button"
                  >
                    <Globe className="h-4 w-4 text-text-40" />
                    <ChevronDown className="h-3.5 w-3.5 text-text-40" />
                  </button>

                  <div className="h-6 w-px bg-border-subtle" />

                  <div className="flex min-w-0 flex-1 items-center gap-2">
                    <span
                      className="font-mono text-text-40"
                      style={{ fontFamily: "var(--font-geist-mono)", fontSize: "14px" }}
                    >
                      https://
                    </span>
                    <input
                      type="text"
                      value={domain}
                      onChange={(event) => setDomain(event.target.value)}
                      onFocus={() => setFocused(true)}
                      onBlur={() => setFocused(false)}
                      placeholder="brand.com"
                      className="min-w-0 flex-1 bg-transparent text-base text-text-100 outline-none placeholder:text-muted-foreground"
                      style={{ fontFamily: "var(--font-geist-mono)" }}
                    />
                  </div>

                  <div className="p-2 text-text-40" aria-hidden="true">
                    {lookupState.loading ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <Search className="h-5 w-5" />
                    )}
                  </div>
                </div>

                <div className="mt-6 border-t border-border-subtle pt-5">
                  <div className="flex items-center gap-3 overflow-x-auto pb-1">
                    <span className="shrink-0 text-sm font-medium text-text-70">
                      Try these brands
                    </span>
                    {suggestedBrands.map((brand) => (
                      <button
                        key={brand.domain}
                        type="button"
                        onClick={() => handleSuggestedBrandClick(brand.domain)}
                        className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-3 text-sm font-semibold transition-colors ${
                          normalizeLookupValue(domain) === brand.domain
                            ? "border-primary/70 bg-primary/10 text-text-100"
                            : "border-border bg-muted/70 text-text-70 hover:border-border-interactive hover:text-text-100"
                        }`}
                      >
                        <span className="flex h-6 w-6 items-center justify-center overflow-hidden rounded-full bg-card">
                          <img
                            src={`https://www.google.com/s2/favicons?domain=${brand.domain}&sz=64`}
                            alt=""
                            aria-hidden="true"
                            className="h-5 w-5 object-contain"
                          />
                        </span>
                        <span>{brand.domain}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {(lookupState.loading || lookupState.error || lookupState.data) && (
          <BrandDataResult
            profile={profile}
            loading={lookupState.loading}
            error={lookupState.error}
          />
        )}
      </main>

      <Footer />

      <style jsx global>{`
        @keyframes pulse {
          0%,
          100% {
            opacity: 0.1;
          }
          50% {
            opacity: 0.2;
          }
        }
      `}</style>
    </div>
  );
}
