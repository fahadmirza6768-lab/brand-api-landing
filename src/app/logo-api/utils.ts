import { API_ENDPOINTS } from "@/services/auth.endpoints";
import type {
  BrandApiData,
  BrandDetails,
  BrandDisplay,
  BrandFetchState,
  BrandSearchResult,
  LogoCandidate,
  SearchState,
} from "./types";

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "";
export const BRAND_SEARCH_URL = `${API_BASE_URL}${API_ENDPOINTS.brandPublic.search}`;
export const BRAND_FETCH_URL = `${API_BASE_URL}${API_ENDPOINTS.brandPublic.fetch}`;

export const emptySearchState: SearchState = { loading: false, error: null, results: [] };
export const emptyBrandFetchState: BrandFetchState = {
  loading: false,
  error: null,
  data: null,
};

export function isRecord(value: unknown): value is BrandApiData {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function getNestedValue(source: BrandApiData | null, path: string[]) {
  let current: unknown = source;

  for (const key of path) {
    if (!isRecord(current)) {
      return undefined;
    }

    current = current[key];
  }

  return current;
}

export function getStringValue(value: unknown): string | undefined {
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
    for (const key of ["name", "title", "label", "value", "hex", "color", "url", "src", "domain"]) {
      const stringValue = getStringValue(value[key]);

      if (stringValue) {
        return stringValue;
      }
    }
  }

  return undefined;
}

export function getStringFromPaths(source: BrandApiData | null, paths: string[][]) {
  for (const path of paths) {
    const stringValue = getStringValue(getNestedValue(source, path));

    if (stringValue) {
      return stringValue;
    }
  }

  return undefined;
}

export function getListFromPaths(source: BrandApiData | null, paths: string[][]) {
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

export function unwrapBrandData(apiData: BrandApiData | null) {
  if (!apiData) {
    return null;
  }

  const data = isRecord(apiData.data) ? apiData.data : null;
  const brand = isRecord(apiData.brand) ? apiData.brand : null;
  const dataBrand = data && isRecord(data.brand) ? data.brand : null;
  const result = isRecord(apiData.result) ? apiData.result : null;

  return dataBrand ?? brand ?? data ?? result ?? apiData;
}

export function normalizeLookupValue(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/.*$/, "");
}

export function buildLookupUrl(domain: string) {
  const normalized = normalizeLookupValue(domain);

  if (!normalized) {
    return "";
  }

  if (/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(normalized)) {
    return `https://${normalized}/`;
  }

  return "";
}

export function normalizeSearchItem(item: unknown): BrandSearchResult | null {
  if (!isRecord(item)) {
    return null;
  }

  const name = getStringFromPaths(item, [["name"], ["title"], ["brandName"]]);
  const domain = getStringFromPaths(item, [["domain"], ["website"], ["url"]]);

  if (!name || !domain) {
    return null;
  }

  return {
    id: getStringFromPaths(item, [["id"], ["urn"]]),
    name,
    domain: normalizeLookupValue(domain),
    logo: getStringFromPaths(item, [["logo"], ["icon"], ["image"], ["src"], ["url"]]),
  };
}

export function unwrapSearchResults(apiData: unknown) {
  if (Array.isArray(apiData)) {
    return apiData;
  }

  if (!isRecord(apiData)) {
    return [];
  }

  for (const key of ["value", "data", "results", "brands", "items"]) {
    const value = apiData[key];

    if (Array.isArray(value)) {
      return value;
    }
  }

  return [];
}

function scoreSearchResult(result: BrandSearchResult, query: string) {
  const normalizedQuery = normalizeLookupValue(query);
  const name = result.name.toLowerCase();
  const domain = result.domain.toLowerCase();
  const domainBase = domain.split(".")[0];

  let score = 0;

  if (name === normalizedQuery) score += 100;
  if (domain === normalizedQuery) score += 95;
  if (domainBase === normalizedQuery) score += 90;
  if (name.startsWith(normalizedQuery)) score += 80;
  if (domain.startsWith(normalizedQuery)) score += 70;
  if (domainBase.startsWith(normalizedQuery)) score += 65;
  if (name.includes(normalizedQuery)) score += 50;
  if (domain.includes(normalizedQuery)) score += 45;

  return score;
}

export function rankSearchResults(results: BrandSearchResult[], query: string) {
  return [...results]
    .sort((a, b) => scoreSearchResult(b, query) - scoreSearchResult(a, query))
    .slice(0, 7);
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
  ]);

  return Array.from(
    new Set(
      colorItems
        .map((item) => getStringValue(item))
        .filter((item): item is string => Boolean(item))
        .map(normalizeColor)
    )
  ).slice(0, 7);
}

function extractColorList(source: BrandApiData | null, path: string[]) {
  return Array.from(
    new Set(
      getListFromPaths(source, [path])
        .map((item) => getStringValue(item))
        .filter((item): item is string => Boolean(item))
        .map(normalizeColor)
    )
  );
}

function extractStringList(source: BrandApiData | null, path: string[]) {
  return Array.from(
    new Set(
      getListFromPaths(source, [path])
        .map((item) => getStringValue(item))
        .filter((item): item is string => Boolean(item))
    )
  );
}

function formatPrimitiveValue(value: unknown) {
  if (value === null || value === undefined || value === "") {
    return undefined;
  }

  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }

  if (typeof value === "string") {
    return value.trim() || undefined;
  }

  return getStringValue(value);
}

function collectLogoCandidates(value: unknown, output: LogoCandidate[]) {
  if (typeof value === "string" && /^https?:\/\//i.test(value)) {
    output.push({ url: value });
    return;
  }

  if (!isRecord(value)) {
    return;
  }

  const url = getStringFromPaths(value, [["url"], ["src"], ["image"], ["logo"]]);

  if (url && /^https?:\/\//i.test(url)) {
    output.push({
      url,
      variant: getStringFromPaths(value, [["variant"]]),
      type: getStringFromPaths(value, [["type"]]),
      theme: getStringFromPaths(value, [["theme"]]),
    });
  }

  for (const key of ["formats", "assets", "sources", "images", "logos"]) {
    const nested = value[key];

    if (Array.isArray(nested)) {
      nested.forEach((item) => collectLogoCandidates(item, output));
    }
  }
}

function extractLogoCandidates(source: BrandApiData | null, searchResult: BrandSearchResult | null) {
  const output: LogoCandidate[] = [];

  getListFromPaths(source, [["logos"], ["logo"], ["icon"]]).forEach((item) => {
    collectLogoCandidates(item, output);
  });

  if (searchResult?.logo) {
    output.push({ url: searchResult.logo, variant: "icon", type: "icon" });
  }

  const seen = new Set<string>();

  return output.filter((candidate) => {
    if (seen.has(candidate.url)) {
      return false;
    }

    seen.add(candidate.url);
    return true;
  });
}

export function chooseLogoSource(
  source: BrandApiData | null,
  searchResult: BrandSearchResult | null,
  variant: string,
  theme: string,
  format: string
) {
  const candidates = extractLogoCandidates(source, searchResult);

  if (!candidates.length) {
    return undefined;
  }

  const scored = candidates.map((candidate, index) => {
    const candidateVariant = `${candidate.variant ?? ""} ${candidate.type ?? ""}`.toLowerCase();
    const url = candidate.url.toLowerCase();
    let score = 100 - index;

    if (candidateVariant.includes(variant)) score += 40;
    if (variant === "icon" && candidateVariant.includes("icon")) score += 20;
    if (candidate.theme?.toLowerCase() === theme) score += 20;
    if (!candidate.theme) score += 5;
    if (format === "svg" && url.includes(".svg")) score += 35;
    if (format === "png" && /\.(png|webp|jpg|jpeg)(\?|$)/i.test(url)) score += 25;

    return { candidate, score };
  });

  return scored.sort((a, b) => b.score - a.score)[0]?.candidate.url;
}

export function buildBrandDisplay(
  source: BrandApiData | null,
  selectedBrand: BrandSearchResult | null
): BrandDisplay {
  const colors = extractColors(source);

  return {
    name:
      getStringFromPaths(source, [["name"], ["title"], ["brandName"]]) ??
      selectedBrand?.name ??
      "Search a brand",
    domain:
      getStringFromPaths(source, [["domain"], ["website"], ["site"], ["url"]]) ??
      selectedBrand?.domain ??
      "",
    description: getStringFromPaths(source, [
      ["description"],
      ["summary"],
      ["longDescription"],
      ["company", "description"],
    ]),
    category: getStringFromPaths(source, [
      ["category"],
      ["industry"],
      ["industries"],
      ["company", "industries"],
    ]),
    colors,
  };
}

export function buildBrandDetails(
  source: BrandApiData | null,
  selectedBrand: BrandSearchResult | null
): BrandDetails {
  const category = isRecord(getNestedValue(source, ["category"]))
    ? (getNestedValue(source, ["category"]) as BrandApiData)
    : null;
  const company = isRecord(getNestedValue(source, ["company"]))
    ? (getNestedValue(source, ["company"]) as BrandApiData)
    : null;
  const financialIdentifiers = isRecord(getNestedValue(company, ["financialIdentifiers"]))
    ? (getNestedValue(company, ["financialIdentifiers"]) as BrandApiData)
    : null;
  const location = isRecord(getNestedValue(company, ["location"]))
    ? (getNestedValue(company, ["location"]) as BrandApiData)
    : null;
  const logos = extractLogoCandidates(source, selectedBrand);
  const links = getListFromPaths(source, [["links"]])
    .map((item) => {
      if (!isRecord(item)) {
        return null;
      }

      const url = getStringFromPaths(item, [["url"], ["href"], ["link"]]);

      if (!url) {
        return null;
      }

      return {
        name: getStringFromPaths(item, [["name"], ["type"], ["platform"], ["label"]]) ?? "link",
        url,
      };
    })
    .filter((item): item is { name: string; url: string } => Boolean(item));
  const images = getListFromPaths(source, [["images"]])
    .map((item) => {
      if (!isRecord(item)) {
        return null;
      }

      const url = getStringFromPaths(item, [["url"], ["src"], ["image"]]);

      if (!url) {
        return null;
      }

      return {
        alt: getStringFromPaths(item, [["alt"], ["title"], ["name"]]),
        url,
      };
    })
    .filter((item): item is { alt: string | undefined; url: string } => Boolean(item));
  const industries = getListFromPaths(company, [["industries"]])
    .map((item) => {
      if (!isRecord(item)) {
        return null;
      }

      return {
        score: formatPrimitiveValue(item.score),
        id: formatPrimitiveValue(item.id),
        name: getStringFromPaths(item, [["name"]]),
        emoji: getStringFromPaths(item, [["emoji"]]),
        slug: getStringFromPaths(item, [["slug"]]),
      };
    })
    .filter(
      (
        item
      ): item is {
        score: string | undefined;
        id: string | undefined;
        name: string | undefined;
        emoji: string | undefined;
        slug: string | undefined;
      } => Boolean(item)
    );

  return {
    id: getStringFromPaths(source, [["id"]]),
    name:
      getStringFromPaths(source, [["name"], ["title"], ["brandName"]]) ??
      selectedBrand?.name ??
      "Search a brand",
    domain:
      getStringFromPaths(source, [["domain"], ["website"], ["site"], ["url"]]) ??
      selectedBrand?.domain ??
      "",
    category: category
      ? {
          name: getStringFromPaths(category, [["name"]]),
          slug: getStringFromPaths(category, [["slug"]]),
          emoji: getStringFromPaths(category, [["emoji"]]),
        }
      : undefined,
    claimed: formatPrimitiveValue(getNestedValue(source, ["claimed"])),
    description: getStringFromPaths(source, [["description"], ["summary"]]),
    longDescription: getStringFromPaths(source, [["longDescription"]]),
    logo: getStringFromPaths(source, [["logo"]]) ?? selectedBrand?.logo,
    logos,
    banner: getStringFromPaths(source, [["banner"], ["cover"], ["coverImage"]]),
    colors: extractColorList(source, ["colors"]),
    brandLogoColors: extractColorList(source, ["brandLogoColors"]),
    brandColors: extractColorList(source, ["brandColors"]),
    fonts: extractStringList(source, ["fonts"]),
    links,
    qualityScore: formatPrimitiveValue(getNestedValue(source, ["qualityScore"])),
    company: {
      employees: formatPrimitiveValue(getNestedValue(company, ["employees"])),
      financialIdentifiers: {
        isin: extractStringList(financialIdentifiers, ["isin"]),
        ticker: extractStringList(financialIdentifiers, ["ticker"]),
      },
      foundedYear: formatPrimitiveValue(getNestedValue(company, ["foundedYear"])),
      industries,
      kind: formatPrimitiveValue(getNestedValue(company, ["kind"])),
      location: {
        city: formatPrimitiveValue(getNestedValue(location, ["city"])),
        country: formatPrimitiveValue(getNestedValue(location, ["country"])),
        countryCode: formatPrimitiveValue(getNestedValue(location, ["countryCode"])),
        region: formatPrimitiveValue(getNestedValue(location, ["region"])),
        state: formatPrimitiveValue(getNestedValue(location, ["state"])),
        subregion: formatPrimitiveValue(getNestedValue(location, ["subregion"])),
      },
    },
    isNsfw: formatPrimitiveValue(getNestedValue(source, ["isNsfw"])),
    urn: getStringFromPaths(source, [["urn"]]),
    images,
  };
}

export function buildBrandFetchSnippet(url: string) {
  return `fetch("${BRAND_FETCH_URL}", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json"
  },
  body: JSON.stringify({
    url: "${url}",
    logo: false
  })
})`;
}
