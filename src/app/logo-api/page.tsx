"use client";

import { useEffect, useMemo, useState } from "react";
import { Footer } from "../components/Footer";
import { Navigation } from "../components/Navigation";
import { LogoApiBenefits } from "./components/LogoApiBenefits";
import { LogoApiCta } from "./components/LogoApiCta";
import { LogoApiHero } from "./components/LogoApiHero";
import { FullBrandDataPanel } from "./components/FullBrandDataPanel";
import { ResponseStatsSection } from "./components/ResponseStatsSection";
import type { LogoFormatId, LogoThemeId, LogoVariantId } from "./constants/logoApi";
import type { BrandApiData, BrandSearchResult } from "./types";
import {
  BRAND_FETCH_URL,
  BRAND_SEARCH_URL,
  buildBrandDetails,
  buildBrandDisplay,
  buildBrandFetchSnippet,
  buildLookupUrl,
  chooseLogoSource,
  emptyBrandFetchState,
  emptySearchState,
  getStringFromPaths,
  isRecord,
  normalizeSearchItem,
  rankSearchResults,
  unwrapBrandData,
  unwrapSearchResults,
} from "./utils";

export default function LogoAPI() {
  const [searchTerm, setSearchTerm] = useState("stripe");
  const [selectedBrand, setSelectedBrand] = useState<BrandSearchResult | null>(null);
  const [searchState, setSearchState] = useState(emptySearchState);
  const [brandFetchState, setBrandFetchState] = useState(emptyBrandFetchState);
  const [activeVariant, setActiveVariant] = useState<LogoVariantId>("icon");
  const [activeTheme, setActiveTheme] = useState<LogoThemeId>("light");
  const [activeFormat, setActiveFormat] = useState<LogoFormatId>("auto");
  const [size, setSize] = useState(128);
  const [copied, setCopied] = useState(false);
  const [failedLogoSrc, setFailedLogoSrc] = useState<string | null>(null);

  const brandSource = useMemo(() => unwrapBrandData(brandFetchState.data), [brandFetchState.data]);
  const display = useMemo(
    () => buildBrandDisplay(brandSource, selectedBrand),
    [brandSource, selectedBrand]
  );
  const details = useMemo(
    () => buildBrandDetails(brandSource, selectedBrand),
    [brandSource, selectedBrand]
  );
  const logoSrc = useMemo(
    () => chooseLogoSource(brandSource, selectedBrand, activeVariant, activeTheme, activeFormat),
    [activeFormat, activeTheme, activeVariant, brandSource, selectedBrand]
  );
  const lookupUrl = selectedBrand ? buildLookupUrl(selectedBrand.domain) : "";
  const requestSnippet = buildBrandFetchSnippet(lookupUrl || "https://example.com/");
  const isLoading = searchState.loading || brandFetchState.loading;
  const canShowLogo = Boolean(logoSrc && failedLogoSrc !== logoSrc);

  useEffect(() => {
    setFailedLogoSrc(null);
  }, [logoSrc]);

  useEffect(() => {
    const query = searchTerm.trim();

    if (!query) {
      setSearchState(emptySearchState);
      setSelectedBrand(null);
      return;
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(async () => {
      setSearchState((current) => ({ ...current, loading: true, error: null }));

      try {
        const response = await fetch(`${BRAND_SEARCH_URL}?name=${encodeURIComponent(query)}`, {
          method: "GET",
          headers: { Accept: "application/json" },
          signal: controller.signal,
        });
        const text = await response.text();
        const json = text ? JSON.parse(text) : {};

        if (!response.ok) {
          const message =
            isRecord(json) && getStringFromPaths(json, [["message"], ["error"], ["detail"]]);
          throw new Error(message || `${response.status} ${response.statusText}`);
        }

        const results = rankSearchResults(
          unwrapSearchResults(json)
            .map(normalizeSearchItem)
            .filter((item): item is BrandSearchResult => Boolean(item)),
          query
        );

        setSearchState({ loading: false, error: null, results });
        setSelectedBrand(results[0] ?? null);
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }

        setSearchState({
          loading: false,
          error: error instanceof Error ? error.message : "Unable to search brands",
          results: [],
        });
      }
    }, 350);

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [searchTerm]);

  useEffect(() => {
    if (!selectedBrand) {
      setBrandFetchState(emptyBrandFetchState);
      return;
    }

    const url = buildLookupUrl(selectedBrand.domain);

    if (!url) {
      setBrandFetchState({
        loading: false,
        error: "Selected result does not include a valid domain",
        data: null,
      });
      return;
    }

    const controller = new AbortController();

    async function fetchBrandData() {
      setBrandFetchState({ loading: true, error: null, data: null });

      try {
        const response = await fetch(BRAND_FETCH_URL, {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ url, logo: false }),
          signal: controller.signal,
        });
        const text = await response.text();
        const json = text ? (JSON.parse(text) as BrandApiData) : {};

        if (!response.ok) {
          const message = getStringFromPaths(json, [["message"], ["error"], ["detail"]]);
          throw new Error(message || `${response.status} ${response.statusText}`);
        }

        setBrandFetchState({ loading: false, error: null, data: json });
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }

        setBrandFetchState({
          loading: false,
          error: error instanceof Error ? error.message : "Unable to fetch brand data",
          data: null,
        });
      }
    }

    fetchBrandData();

    return () => {
      controller.abort();
    };
  }, [selectedBrand]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(requestSnippet);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-primary/30 selection:text-primary">
      <Navigation />

      <LogoApiHero
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedBrand={selectedBrand}
        setSelectedBrand={setSelectedBrand}
        searchState={searchState}
        brandFetchState={brandFetchState}
        activeVariant={activeVariant}
        setActiveVariant={setActiveVariant}
        activeTheme={activeTheme}
        setActiveTheme={setActiveTheme}
        activeFormat={activeFormat}
        setActiveFormat={setActiveFormat}
        size={size}
        setSize={setSize}
        copied={copied}
        handleCopy={handleCopy}
        display={display}
        lookupUrl={lookupUrl}
        logoSrc={logoSrc}
        isLoading={isLoading}
        canShowLogo={canShowLogo}
        onLogoError={() => setFailedLogoSrc(logoSrc ?? null)}
      />

      <FullBrandDataPanel details={details} rawData={brandFetchState.data} />
      <LogoApiBenefits />
      <ResponseStatsSection
        name={display.name}
        domain={display.domain}
        colorsCount={display.colors.length}
        hasLogo={Boolean(logoSrc)}
      />
      <LogoApiCta />

      <Footer />
    </div>
  );
}
