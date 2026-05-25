export type BrandApiData = Record<string, unknown>;

export type BrandSearchResult = {
  id?: string;
  name: string;
  domain: string;
  logo?: string;
};

export type SearchState = {
  loading: boolean;
  error: string | null;
  results: BrandSearchResult[];
};

export type BrandFetchState = {
  loading: boolean;
  error: string | null;
  data: BrandApiData | null;
};

export type LogoCandidate = {
  url: string;
  variant?: string;
  type?: string;
  theme?: string;
};

export type BrandDisplay = {
  name: string;
  domain: string;
  description?: string;
  category?: string;
  colors: string[];
};

export type BrandDetails = {
  id?: string;
  name: string;
  domain: string;
  category?: {
    name?: string;
    slug?: string;
    emoji?: string;
  };
  claimed?: string;
  description?: string;
  longDescription?: string;
  logo?: string;
  logos: LogoCandidate[];
  banner?: string;
  colors: string[];
  brandLogoColors: string[];
  brandColors: string[];
  fonts: string[];
  links: Array<{ name: string; url: string }>;
  qualityScore?: string;
  company: {
    employees?: string;
    financialIdentifiers: {
      isin: string[];
      ticker: string[];
    };
    foundedYear?: string;
    industries: Array<{
      score?: string;
      id?: string;
      name?: string;
      emoji?: string;
      slug?: string;
    }>;
    kind?: string;
    location: {
      city?: string;
      country?: string;
      countryCode?: string;
      region?: string;
      state?: string;
      subregion?: string;
    };
  };
  isNsfw?: string;
  urn?: string;
  images: Array<{ alt?: string; url: string }>;
};
