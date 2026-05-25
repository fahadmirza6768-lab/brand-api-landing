"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  BriefcaseBusiness,
  Calendar,
  Compass,
  ExternalLink,
  Loader2,
  MapPin,
  Tags,
  UsersRound,
} from "lucide-react";
import { API_ENDPOINTS } from "@/services/auth.endpoints";

type LookupTypeId = "domain" | "ticker" | "isin" | "crypto";

type BrandApiDemoSectionProps = {
  query: string;
  setLookupType: (type: LookupTypeId) => void;
  setQuery: (query: string) => void;
};

type BrandApiData = Record<string, unknown>;
type BrandApiState = {
  loading: boolean;
  error: string | null;
  data: BrandApiData | null;
  requestedUrl: string;
};
type JsonTabId = "logos" | "colors" | "fonts" | "images" | "company";
type BrandLink = {
  label: string;
  url: string;
};
type LookupBrand = {
  name: string;
  apiUrl: string;
};
type NormalizedBrandDisplay = {
  name: string;
  domain: string;
  description?: string;
  category?: string;
  location?: string;
  founded?: string;
  companyType?: string;
  employees?: string;
  colors: string[];
  fonts: string[];
  logoSources: string[];
  bannerSrc?: string;
  links: BrandLink[];
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "";
const BRAND_FETCH_ENDPOINT = API_ENDPOINTS.brandPublic.fetch;
const BRAND_FETCH_URL = `${API_BASE_URL}${BRAND_FETCH_ENDPOINT}`;
const jsonTabs: Array<{ id: JsonTabId; label: string }> = [
  { id: "logos", label: "Logos" },
  { id: "colors", label: "Colors" },
  { id: "fonts", label: "Fonts" },
  { id: "images", label: "Images" },
  { id: "company", label: "Company" },
];
const emptyApiState: BrandApiState = {
  loading: false,
  error: null,
  data: null,
  requestedUrl: "",
};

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

function formatSearchName(value: string) {
  const normalized = normalizeLookupValue(value);
  const nameBase = normalized.includes(".") ? normalized.split(".")[0] : normalized;
  const words = nameBase.split(/[-_\s]+/).filter(Boolean);

  return words.length
    ? words.map((word) => `${word.charAt(0).toUpperCase()}${word.slice(1)}`).join(" ")
    : value.trim();
}

function buildLookupBrand(value: string): LookupBrand | null {
  const apiUrl = buildLookupUrl(value);

  if (!apiUrl) {
    return null;
  }

  return {
    name: formatSearchName(value),
    apiUrl,
  };
}

function getBrandFetchPayload(brand: LookupBrand) {
  return {
    url: brand.apiUrl,
    logo: false,
  };
}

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

    for (const key of ["name", "title", "label", "value", "hex", "color", "url", "src", "domain"]) {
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

function unwrapBrandData(apiData: BrandApiData | null) {
  if (!apiData) {
    return null;
  }

  const data = isRecord(apiData.data) ? apiData.data : null;
  const directBrand = isRecord(apiData.brand) ? apiData.brand : null;
  const dataBrand = data && isRecord(data.brand) ? data.brand : null;
  const result = isRecord(apiData.result) ? apiData.result : null;

  return dataBrand ?? directBrand ?? data ?? result ?? apiData;
}

function normalizeColor(value: string) {
  const trimmed = value.trim();

  if (/^[0-9a-f]{3,8}$/i.test(trimmed)) {
    return `#${trimmed}`;
  }

  return trimmed;
}

function extractColors(source: BrandApiData | null) {
  const colorItems = getListFromPaths(source, [
    ["colors"],
    ["brandColors"],
    ["brandLogoColors"],
    ["brand", "colors"],
    ["data", "colors"],
  ]);
  const colors = colorItems
    .map((item) => getStringValue(item))
    .filter((item): item is string => Boolean(item))
    .map(normalizeColor);

  return Array.from(new Set(colors)).slice(0, 10);
}

function collectLogoSources(value: unknown, output: string[]) {
  if (typeof value === "string" && /^https?:\/\//i.test(value)) {
    output.push(value);
    return;
  }

  if (!isRecord(value)) {
    return;
  }

  for (const key of ["src", "url", "image", "logo"]) {
    collectLogoSources(value[key], output);
  }

  for (const key of ["formats", "assets", "sources", "images"]) {
    const nested = value[key];

    if (Array.isArray(nested)) {
      nested.forEach((item) => collectLogoSources(item, output));
    }
  }
}

function extractLogoSources(source: BrandApiData | null) {
  const output: string[] = [];
  const logoItems = [
    ...getListFromPaths(source, [["logos"]]),
    ...getListFromPaths(source, [["logo"]]),
    ...getListFromPaths(source, [["icon"]]),
  ];

  logoItems.forEach((item) => collectLogoSources(item, output));

  return Array.from(new Set(output)).slice(0, 9);
}

function extractFonts(source: BrandApiData | null) {
  const fontItems = getListFromPaths(source, [["fonts"], ["brand", "fonts"], ["data", "fonts"]]);
  const fonts = fontItems
    .map((item) => getStringValue(item))
    .filter((item): item is string => Boolean(item));

  return Array.from(new Set(fonts)).slice(0, 4);
}

function extractLinks(source: BrandApiData | null) {
  const linkItems = getListFromPaths(source, [["links"], ["socials"], ["brand", "links"]]);
  const links = linkItems
    .map((item) => {
      if (!isRecord(item)) {
        return null;
      }

      const url = getStringFromPaths(item, [["url"], ["href"], ["link"]]);

      if (!url) {
        return null;
      }

      return {
        label: getStringFromPaths(item, [["name"], ["type"], ["platform"], ["label"]]) ?? "link",
        url,
      };
    })
    .filter((item): item is BrandLink => Boolean(item));

  return links.slice(0, 7);
}

function buildDisplayData(brand: LookupBrand, apiData: BrandApiData | null): NormalizedBrandDisplay {
  const source = unwrapBrandData(apiData);
  const domain =
    getStringFromPaths(source, [["domain"], ["website"], ["site"], ["url"]]) ??
    normalizeLookupValue(brand.apiUrl);

  return {
    name: getStringFromPaths(source, [["name"], ["title"], ["brandName"]]) ?? brand.name,
    domain,
    description: getStringFromPaths(source, [
      ["description"],
      ["longDescription"],
      ["summary"],
      ["company", "description"],
    ]),
    category: getStringFromPaths(source, [
      ["category"],
      ["industry"],
      ["industries"],
      ["company", "industry"],
      ["company", "industries"],
    ]),
    location: getStringFromPaths(source, [
      ["location"],
      ["headquarters"],
      ["hq"],
      ["company", "location"],
      ["company", "headquarters"],
    ]),
    founded: getStringFromPaths(source, [
      ["founded"],
      ["foundedYear"],
      ["yearFounded"],
      ["company", "founded"],
      ["company", "foundedYear"],
    ]),
    companyType: getStringFromPaths(source, [
      ["companyType"],
      ["type"],
      ["ownership"],
      ["kind"],
      ["company", "type"],
      ["company", "ownership"],
      ["company", "kind"],
    ]),
    employees: getStringFromPaths(source, [
      ["employees"],
      ["employeeCount"],
      ["company", "employees"],
      ["company", "employeeCount"],
    ]),
    colors: extractColors(source),
    fonts: extractFonts(source),
    logoSources: extractLogoSources(source),
    bannerSrc: getStringFromPaths(source, [
      ["banner"],
      ["cover"],
      ["coverImage"],
      ["image"],
      ["images"],
    ]),
    links: extractLinks(source),
  };
}

function BrandLogoPreview({
  brand,
  src,
  className = "",
}: {
  brand: LookupBrand;
  src?: string;
  className?: string;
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
        className={`max-h-[72%] max-w-[72%] object-contain ${className}`}
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-card text-sm font-black text-foreground">
      {brand.name.charAt(0).toUpperCase()}
    </span>
  );
}

function BrandDetailPanel({
  brand,
  apiData,
  loading,
  error,
}: {
  brand: LookupBrand;
  apiData: BrandApiData | null;
  loading: boolean;
  error: string | null;
}) {
  const display = useMemo(() => buildDisplayData(brand, apiData), [apiData, brand]);
  const metaItems = [
    { icon: MapPin, value: display.location },
    { icon: Calendar, value: display.founded },
    { icon: BriefcaseBusiness, value: display.companyType },
    { icon: UsersRound, value: display.employees },
  ].filter((item): item is { icon: typeof MapPin; value: string } => Boolean(item.value));

  return (
    <div className="overflow-hidden rounded-lg bg-card">
      <div
        className="relative h-32 overflow-hidden bg-bg-surface-2"
        style={
          display.colors.length
            ? {
                background: `linear-gradient(135deg, ${display.colors.slice(0, 3).join(", ")})`,
              }
            : undefined
        }
      >
        {display.bannerSrc && (
          <img
            src={display.bannerSrc}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-80"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-bg-surface-1/20" />
        <div className="absolute -bottom-8 left-7 flex h-20 w-20 items-center justify-center rounded-full border-4 border-bg-surface-1 bg-bg-page">
          <BrandLogoPreview brand={brand} src={display.logoSources[0]} />
        </div>
      </div>

      <div className="px-7 pb-7 pt-12">
        <h2 className="text-[26px] font-black text-text-100">{display.name}</h2>
        <p className="mt-1 text-[13px] text-text-70">{display.domain}</p>

        {display.category && (
          <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-[11px] font-black text-text-100">
            <Tags className="h-3 w-3" />
            {display.category}
          </div>
        )}

        {display.description && (
          <p className="mt-5 text-[14px] leading-6 text-text-70">{display.description}</p>
        )}

        {(loading || error) && (
          <div
            className={`mt-5 flex items-start gap-2 rounded-md border px-3 py-2 text-[12px] leading-5 ${
              error
                ? "border-destructive/20 bg-destructive/10 text-destructive"
                : "border-border bg-muted text-text-70"
            }`}
          >
            {error ? (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            ) : (
              <Loader2 className="mt-0.5 h-4 w-4 shrink-0 animate-spin" />
            )}
            <span>{error ? `API error: ${error}` : "Fetching live API data..."}</span>
          </div>
        )}

        {display.links.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-4 text-[12px] font-black text-text-70">
            {display.links.map((link) => (
              <a
                key={`${link.label}-${link.url}`}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="flex h-6 items-center justify-center rounded-full transition-colors hover:text-text-100"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}

        {metaItems.length > 0 && (
          <div className="mt-6 grid gap-5 text-[13px] text-text-70 sm:grid-cols-2">
            {metaItems.map(({ icon: Icon, value }) => (
              <div key={value} className="flex items-center gap-3">
                <Icon className="h-4 w-4" />
                {value}
              </div>
            ))}
          </div>
        )}

        {display.logoSources.length > 0 && (
          <div className="mt-7">
            <h3 className="mb-3 text-[13px] font-black text-text-100">Logos</h3>
            <div className="grid grid-cols-3 gap-3">
              {display.logoSources.slice(0, 8).map((logoSrc) => (
                <div
                  key={logoSrc}
                  className="flex aspect-[1.55] items-center justify-center rounded border border-border-interactive bg-muted"
                >
                  <BrandLogoPreview brand={brand} src={logoSrc} />
                </div>
              ))}
            </div>
          </div>
        )}

        {display.colors.length > 0 && (
          <div className="mt-7">
            <h3 className="mb-3 text-[13px] font-black text-text-100">Colors</h3>
            <div className="flex flex-wrap gap-0">
              {display.colors.map((color) => (
                <span
                  key={color}
                  className="-mr-1 h-9 w-9 rounded-full border border-bg-surface-1"
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>
        )}

        {display.fonts.length > 0 && (
          <div className="mt-7">
            <h3 className="mb-3 text-[13px] font-black text-text-100">Fonts</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {display.fonts.map((font, index) => (
                <div
                  key={`${font}-${index}`}
                  className="flex items-center gap-3 rounded border border-border-interactive bg-muted px-3 py-3"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-card text-[12px] font-black">
                    {font.slice(0, 2)}
                  </span>
                  <div className="text-[12px] font-black text-text-100">{font}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function buildEmptyTabResponse(brand: LookupBrand, apiState: BrandApiState, activeTab: JsonTabId) {
  return {
    tab: activeTab,
    request: {
      endpoint: BRAND_FETCH_URL || BRAND_FETCH_ENDPOINT,
      payload: getBrandFetchPayload(brand),
    },
    status: apiState.loading ? "loading" : apiState.error ? "error" : "ready",
    error: apiState.error,
  };
}

function buildTabResponse(apiData: BrandApiData, activeTab: JsonTabId) {
  const source = unwrapBrandData(apiData) ?? apiData;

  if (activeTab === "logos") {
    return {
      logo: getNestedValue(source, ["logo"]),
      logos: getNestedValue(source, ["logos"]),
      logoColors: getNestedValue(source, ["brandLogoColors"]),
    };
  }

  if (activeTab === "colors") {
    return {
      colors: getNestedValue(source, ["colors"]),
      brandColors: getNestedValue(source, ["brandColors"]),
      brandLogoColors: getNestedValue(source, ["brandLogoColors"]),
    };
  }

  if (activeTab === "fonts") {
    return {
      fonts: getNestedValue(source, ["fonts"]),
    };
  }

  if (activeTab === "images") {
    return {
      banner: getNestedValue(source, ["banner"]),
      images: getNestedValue(source, ["images"]),
    };
  }

  return {
    id: getNestedValue(source, ["id"]),
    urn: getNestedValue(source, ["urn"]),
    name: getNestedValue(source, ["name"]),
    domain: getNestedValue(source, ["domain"]),
    category: getNestedValue(source, ["category"]),
    claimed: getNestedValue(source, ["claimed"]),
    description: getNestedValue(source, ["description"]),
    longDescription: getNestedValue(source, ["longDescription"]),
    company: getNestedValue(source, ["company"]),
    links: getNestedValue(source, ["links"]),
    qualityScore: getNestedValue(source, ["qualityScore"]),
    isNsfw: getNestedValue(source, ["isNsfw"]),
  };
}

function JsonResponsePanel({
  brand,
  apiState,
  onRefresh,
}: {
  brand: LookupBrand;
  apiState: BrandApiState;
  onRefresh: () => void;
}) {
  const [activeTab, setActiveTab] = useState<JsonTabId>("logos");

  useEffect(() => {
    setActiveTab("logos");
  }, [brand]);

  const response = useMemo(() => {
    if (apiState.data) {
      return JSON.stringify(buildTabResponse(apiState.data, activeTab), null, 2);
    }

    return JSON.stringify(buildEmptyTabResponse(brand, apiState, activeTab), null, 2);
  }, [activeTab, apiState, brand]);

  return (
    <div className="overflow-hidden rounded-lg bg-bg-surface-1">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-[12px] font-black text-text-100">
        <button
          type="button"
          onClick={onRefresh}
          className="inline-flex items-center gap-2 text-text-100 transition-colors hover:text-accent-volt"
        >
          Request update
          {apiState.loading ? (
            <Loader2 className="h-3 w-3 animate-spin" />
          ) : (
            <ExternalLink className="h-3 w-3" />
          )}
        </button>
        <a
          href="/docs"
          className="inline-flex items-center gap-2 text-text-100 transition-colors hover:text-accent-volt"
        >
          Open docs
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
      <div className="flex gap-7 overflow-x-auto border-b border-border-subtle px-5 text-[12px] font-black text-text-70">
        {jsonTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`border-b-2 py-3 ${
              activeTab === tab.id
                ? "border-text-100 text-text-100"
                : "border-transparent hover:text-text-100"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <pre className="brand-api-hidden-scrollbar max-h-[520px] overflow-auto p-4 text-[11px] leading-6 text-syntax-blue sm:max-h-[760px] sm:p-5 sm:text-[12px]">
        <code>{response}</code>
      </pre>
    </div>
  );
}

export function BrandApiDemoSection({ query }: BrandApiDemoSectionProps) {
  const [selectedBrand, setSelectedBrand] = useState<LookupBrand | null>(null);
  const [apiState, setApiState] = useState<BrandApiState>(emptyApiState);
  const [requestNonce, setRequestNonce] = useState(0);

  useEffect(() => {
    const normalizedQuery = normalizeLookupValue(query);

    if (!normalizedQuery) {
      setSelectedBrand(null);
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setSelectedBrand(buildLookupBrand(query));
    }, 450);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [query]);

  useEffect(() => {
    if (!selectedBrand) {
      setApiState(emptyApiState);
      return;
    }

    const controller = new AbortController();

    async function fetchBrandData() {
      if (!selectedBrand) {
        return;
      }

      setApiState({
        loading: true,
        error: null,
        data: null,
        requestedUrl: selectedBrand.apiUrl,
      });

      try {
        const response = await fetch(BRAND_FETCH_URL, {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify(getBrandFetchPayload(selectedBrand)),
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

        setApiState({
          loading: false,
          error: null,
          data: json,
          requestedUrl: selectedBrand.apiUrl,
        });
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }

        setApiState({
          loading: false,
          error: error instanceof Error ? error.message : "Unable to fetch brand data",
          data: null,
          requestedUrl: selectedBrand.apiUrl,
        });
      }
    }

    fetchBrandData();

    return () => {
      controller.abort();
    };
  }, [requestNonce, selectedBrand]);

  return (
    <div className="relative z-10 mt-4 rounded-lg border border-border-subtle bg-bg-page/70 p-2 backdrop-blur-xl sm:p-3">
      {selectedBrand ? (
        <div className="grid gap-3 lg:grid-cols-[1fr_1.05fr]">
          <BrandDetailPanel
            brand={selectedBrand}
            apiData={apiState.data}
            loading={apiState.loading}
            error={apiState.error}
          />
          <JsonResponsePanel
            brand={selectedBrand}
            apiState={apiState}
            onRefresh={() => setRequestNonce((nonce) => nonce + 1)}
          />
        </div>
      ) : (
        <div className="rounded-lg bg-bg-surface-1 px-6 py-8">
          <div className="flex min-h-[412px] flex-col items-center justify-center text-center">
            <div className="mb-7 flex h-11 w-11 items-center justify-center rounded-full border-2 border-border-interactive text-text-70">
              <Compass className="h-5 w-5" />
            </div>
            <p className="max-w-[470px] text-[14px] font-black leading-6 text-text-70">
              Start typing a brand name or domain to fetch live product data.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
