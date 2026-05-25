import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next"
import { Providers } from "./providers"
import "@/styles/index.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const googleClientId =
  process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID?.trim() ||
  process.env.GOOGLE_WEB_CLIENT_ID?.trim() ||
  process.env.GOOGLE_CLIENT_ID?.trim() ||
  "";

const themeScript = `
(function() {
  try {
    var storedTheme = localStorage.getItem('theme');
    var theme = storedTheme === 'dark' || storedTheme === 'light' ? storedTheme : null;
    var legacyTheme = localStorage.getItem('brandsapi-theme');
    var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (!theme && (legacyTheme === 'dark' || legacyTheme === 'light')) {
      theme = legacyTheme;
      localStorage.setItem('theme', theme);
    }

    if (theme === 'dark' || (!theme && systemDark)) {
      document.documentElement.classList.add('dark');
      document.documentElement.style.colorScheme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = 'light';
    }
  } catch (e) {}
})();
`;

export const metadata: Metadata = {
  metadataBase: new URL("https://brandapi.com"),
  title: {
    default:
      "BrandApi — #1 Brandfetch Alternative | Most Accurate Brand Data API",
    template: "%s | BrandApi",
  },
  description:
    "The best Brandfetch Alternative — 50% cheaper, 99.97% data accuracy. Fetch logos, colors, fonts, and company metadata for 44M+ brands with one API call. Free tier available.",
  keywords: [
    "Brandfetch Alternative",
    "BrandApi competitor",
    "brand API",
    "logo API",
    "brand data API",
    "company logos API",
    "brand colors API",
    "brand fonts API",
    "developer API",
    "BrandApi",
    "logo.dev alternative",
    "clearbit alternative",
    "brand assets API",
    "company metadata API",
    "cheap brand API",
    "accurate brand data",
    "brand logo API free",
  ],
  authors: [{ name: "BrandApi" }],
  creator: "BrandApi",
  publisher: "BrandApi",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://brandapi.com",
    siteName: "BrandApi",
    title:
      "BrandApi — Best Brandfetch Alternative | Cheapest & Most Accurate Brand Data API",
    description:
      "99.97% accurate brand data at half the price of BrandApi. Logos, colors, fonts & metadata for 44M+ brands. Free tier. 94ms avg response.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "BrandApi — The Most Accurate Brand Data API & Best Brandfetch Alternative",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BrandApi — Best Brandfetch Alternative | 50% Cheaper, More Accurate",
    description:
      "99.97% accurate brand data. Logos, colors, fonts & metadata for 44M+ brands. $50/mo vs BrandApi's $99/mo.",
    images: ["/og-image.png"],
    creator: "@brandapi",
  },
  alternates: {
    canonical: "https://brandapi.com",
  },
  icons: {
    icon: "/favicon.ico",
  },
  other: {
    "google-site-verification": "",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "BrandApi",
              url: "https://brandapi.com",
              logo: "https://brandapi.com/logo.png",
              description:
                "The most accurate brand data API and best Brandfetch Alternative. Logos, colors, fonts, and company metadata for 44M+ brands.",
              sameAs: [
                "https://twitter.com/BrandApi",
                "https://github.com/BrandApi",
              ],
            }),
          }}
        />
        {/* SoftwareApplication Schema with Competitor Pricing Context */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "BrandApi",
              applicationCategory: "DeveloperApplication",
              operatingSystem: "Any",
              description:
                "Brand data API — the most accurate and affordable Brandfetch Alternative. 99.97% accuracy, 44M+ brands, from $0/mo.",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                ratingCount: "127",
                bestRating: "5",
              },
              offers: [
                {
                  "@type": "Offer",
                  name: "Free",
                  price: "0",
                  priceCurrency: "USD",
                  description: "100 API calls/month, logos, brand search. Free forever.",
                },
                {
                  "@type": "Offer",
                  name: "Pro",
                  price: "50",
                  priceCurrency: "USD",
                  description:
                    "10,000 API calls/month, all brand attributes, priority support, webhooks.",
                },
              ],
            }),
          }}
        />
        {/* WebSite Schema for Sitelinks Search Box */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "BrandApi",
              url: "https://brandapi.com",
              description: "The best Brandfetch Alternative — most accurate and affordable brand data API.",
              potentialAction: {
                "@type": "SearchAction",
                target: "https://brandapi.com/search?q={search_term_string}",
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
      </head>
      <body className="bg-background text-foreground antialiased">
        <Providers googleClientId={googleClientId}>
          <Analytics />
          {children}
        </Providers>
      </body>
    </html>
  );
}





