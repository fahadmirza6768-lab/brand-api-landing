"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { DASHBOARD_URL } from "@/lib/site";
import {
  ArrowRight,
  BriefcaseBusiness,
  Calendar,
  Layers,
  MapPin,
  Plug,
  UsersRound,
  Zap,
} from "lucide-react";

const colorBrands = [
  {
    name: "Netflix",
    logo: "N",
    primary: "#E50914",
    deep: "#31050A",
    iconBg: "#050507",
    line: "rgba(255, 255, 255, 0.16)",
    mark: "letter",
  },
  {
    name: "HubSpot",
    logo: "H",
    primary: "#FF5C35",
    deep: "#1A2B3A",
    iconBg: "#FF5C35",
    line: "rgba(255, 255, 255, 0.14)",
    mark: "hub",
  },
  {
    name: "GoDaddy",
    logo: "G",
    primary: "#13B4B3",
    deep: "#063634",
    iconBg: "#050507",
    line: "rgba(255, 255, 255, 0.13)",
    mark: "loop",
  },
] as const;

const imageTiles = [
  {
    className:
      "col-span-1 row-span-2 bg-[linear-gradient(160deg,#A7C7E7,#203A52_55%,#C8FF57_56%,#C8FF57_72%,#192635_73%)]",
  },
  {
    className: "bg-[linear-gradient(135deg,#D8D2C7,#8A7563_48%,#2A211F_49%,#DCD2C4_52%,#7D685C)]",
  },
  {
    className: "bg-[linear-gradient(145deg,#F3EFE8,#C8D0D6_54%,#10151C_55%,#EFF2F5_56%,#D6DEE8)]",
  },
  {
    className:
      "bg-[linear-gradient(145deg,#DDE4EC,#121821_42%,#D7C27D_43%,#D7C27D_58%,#202B36_59%)]",
  },
  {
    className: "bg-[linear-gradient(135deg,#1C222B,#C8BDA9_40%,#5D5148_41%,#1C222B_70%)]",
  },
  {
    className: "bg-[linear-gradient(145deg,#D8D3C8,#A8937D,#332B25)]",
  },
] as const;

const workflowFeatures = [
  {
    icon: Zap,
    title: "Powerful and scalable.",
    text: "We handle millions of requests and stay stable under heavy loads.",
  },
  {
    icon: Plug,
    title: "Easy to integrate.",
    text: "Get started in an afternoon, and go in production in less than a day.",
  },
  {
    icon: Layers,
    title: "Beyond Logos.",
    text: "Brand API returns all brand attributes, from fonts to firmographics.",
  },
] as const;

const codeLines = [
  "1  {",
  '2    "id": "id0-D_upf6",',
  '3    "name": "Epidemic Sound",',
  '4    "domain": "epidemicsound.com",',
  '5    "claimed": false,',
  '6    "description": "Unlock more magic...",',
  '7    "longDescription": "Epidemic Sound...",',
  '8    "links": [',
  "9      {",
  '10       "name": "youtube",',
  '11       "url": "https://youtube.com/..."',
  "12     },",
  "13     {",
  '14       "name": "twitter",',
  '15       "url": "https://twitter.com/..."',
  "16     },",
  "17     {",
  '18       "name": "linkedin",',
  '19       "url": "https://linkedin.com/..."',
  "20     }",
  "21   ]",
  "22 }",
] as const;

const workflowLogoTiles = [
  { bg: "bg-white/14", fg: "text-white", mark: "wave" },
  { bg: "bg-white", fg: "text-bg-page", mark: "bolt" },
  { bg: "bg-[#11151E]", fg: "text-accent-volt", mark: "mono" },
  { bg: "bg-[#2B2D30]", fg: "text-white", mark: "play" },
  { bg: "bg-[#3A3A3A]", fg: "text-text-100", mark: "ring" },
] as const;

function WorkflowLogoMark({ mark }: { mark: (typeof workflowLogoTiles)[number]["mark"] }) {
  if (mark === "wave") {
    return (
      <span className="flex items-end gap-1">
        {[16, 26, 20, 31].map((height) => (
          <span key={height} className="w-1.5 rounded-full bg-current" style={{ height }} />
        ))}
      </span>
    );
  }

  if (mark === "bolt") {
    return <span className="text-4xl font-black leading-none">Z</span>;
  }

  if (mark === "mono") {
    return <span className="text-3xl font-black leading-none">M</span>;
  }

  if (mark === "play") {
    return (
      <span className="h-0 w-0 border-y-[14px] border-l-[22px] border-y-transparent border-l-current" />
    );
  }

  return <span className="h-9 w-9 rounded-full border-[7px] border-current border-r-transparent" />;
}

function ColorBrandMark({ brand }: { brand: (typeof colorBrands)[number] }) {
  if (brand.mark === "hub") {
    return (
      <span className="relative h-8 w-8">
        <span className="absolute left-1 top-3 h-0.5 w-6 rotate-[35deg] bg-white" />
        <span className="absolute left-3 top-1 h-6 w-0.5 bg-white" />
        <span className="absolute left-0 top-1 h-2 w-2 rounded-full bg-white" />
        <span className="absolute right-0 top-3 h-2.5 w-2.5 rounded-full bg-white" />
        <span className="absolute bottom-0 left-3 h-2.5 w-2.5 rounded-full bg-white" />
      </span>
    );
  }

  if (brand.mark === "loop") {
    return (
      <span className="h-8 w-8 rounded-full border-[3px] border-current">
        <span className="block h-full w-full rounded-full border-[3px] border-current opacity-50" />
      </span>
    );
  }

  return <span className="text-4xl font-black text-[#E50914]">{brand.logo}</span>;
}

function WorkflowPanel() {
  return (
    <div className="mt-8 overflow-hidden rounded-2xl border border-border-subtle bg-bg-surface-1">
      <div className="grid min-h-[auto] lg:min-h-[480px] lg:grid-cols-[1fr_1.25fr]">
        <div className="p-6 sm:p-8">
          <p className="mb-4 text-[13px] font-black uppercase text-accent-volt">
            Developer-first design
          </p>
          <h2 className="text-[26px] font-black leading-tight text-text-100">
            Modern APIs, Modern Workflows
          </h2>
          <p className="mt-6 max-w-[390px] text-[16px] leading-7 text-text-70">
            Brand API provides a single, elegant interface that abstracts brand data.
          </p>

          <div className="mt-7 flex flex-wrap gap-4">
            <a
              href={DASHBOARD_URL}
              className="inline-flex w-full sm:w-fit justify-center h-11 items-center gap-3 rounded-full bg-accent-volt px-6 text-[15px] font-black text-bg-page transition-colors duration-150 hover:brightness-110"
            >
              Get started
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/pricing"
              className="inline-flex w-full sm:w-fit h-11 items-center justify-center rounded-full border-2 border-border-interactive px-6 text-[15px] font-black text-text-100 transition-colors duration-150 hover:border-accent-volt/70"
            >
              See pricing
            </Link>
          </div>

          <div className="mt-10 space-y-8">
            {workflowFeatures.map((feature) => {
              const Icon = feature.icon;

              return (
                <div key={feature.title} className="flex gap-4">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-text-100" />
                  <p className="max-w-[410px] text-[16px] leading-7 text-text-70">
                    <span className="font-black text-text-100">{feature.title}</span> {feature.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative min-h-[420px] overflow-hidden border-t border-border-subtle bg-bg-page/40 sm:min-h-[460px] lg:border-l lg:border-t-0">
          <pre className="absolute inset-y-0 left-0 w-[58%] overflow-hidden p-4 text-[10px] leading-[1.9] text-text-40 sm:p-7 sm:text-[12px]">
            <code>
              {codeLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </code>
          </pre>
          <div className="pointer-events-none absolute inset-y-0 left-[35%] w-28 bg-gradient-to-r from-transparent via-bg-page/70 to-bg-page" />

          <div className="absolute right-0 top-5 w-[78%] min-w-0 overflow-hidden rounded-l-2xl border border-border-subtle bg-[#202020] shadow-2xl sm:w-[68%] sm:min-w-[360px]">
            <div className="h-[84px] bg-[linear-gradient(135deg,#35B6F1,#35B6F1_42%,#F2C4A6_43%,#F2C4A6_64%,#1E1E1E_65%)]">
              <div className="flex h-full items-center justify-end pr-7 text-[26px] font-black leading-none text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
                We bring
                <br />
                the sound.
              </div>
            </div>

            <div className="relative px-6 pb-7 pt-12">
              <div className="absolute -top-9 left-6 flex h-[72px] w-[72px] items-center justify-center rounded-full bg-white text-bg-page shadow-2xl">
                <span className="flex h-10 w-10 items-end justify-center gap-1 text-bg-page">
                  {[18, 30, 24, 36].map((height) => (
                    <span key={height} className="w-2 rounded-full bg-current" style={{ height }} />
                  ))}
                </span>
              </div>

              <h3 className="text-2xl font-black text-text-100">Epidemic Sound</h3>
              <p className="mt-4 max-w-[390px] text-[13px] leading-6 text-text-70">
                Unlock more magic with music, sound effects, and soundtracking tools. All rights
                included. Publish worry-free, worldwide.
              </p>

              <div className="mt-5 grid gap-4 text-[13px] text-text-70 sm:grid-cols-2">
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4" />
                  Stockholm, SE
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4" />
                  2009
                </div>
                <div className="flex items-center gap-3">
                  <BriefcaseBusiness className="h-4 w-4" />
                  Privately Held
                </div>
                <div className="flex items-center gap-3">
                  <UsersRound className="h-4 w-4" />
                  201-500 employees
                </div>
              </div>

              <p className="mt-5 text-[13px] font-black text-text-100">Logos</p>
              <div className="mt-3 grid grid-cols-3 gap-3">
                {workflowLogoTiles.map((item) => (
                  <div
                    key={item.mark}
                    className={`flex aspect-[1.28] items-center justify-center rounded border border-border-interactive ${item.bg} ${item.fg}`}
                  >
                    <WorkflowLogoMark mark={item.mark} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bg-surface-1 to-transparent" />
        </div>
      </div>
    </div>
  );
}

export function BrandApiVisualAssetsSection() {
  const [activeBrand, setActiveBrand] = useState(0);
  const brand = colorBrands[activeBrand];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveBrand((current) => (current + 1) % colorBrands.length);
    }, 2400);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="bg-bg-page px-4 pb-16 sm:px-6">
      <div className="mx-auto max-w-[1160px]">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="overflow-hidden rounded-2xl border border-border-subtle bg-bg-surface-1">
            <div className="p-6 pb-8">
              <p className="mb-4 text-[13px] font-black uppercase text-accent-volt">Colors</p>
              <h2 className="text-[25px] font-black leading-[1.25] text-text-100">
                50 shades
                <br />
                of every brand
              </h2>
            </div>

            <div className="relative h-[192px] border-t border-border-interactive bg-[#1C1D1F]">
              <div
                key={brand.name}
                className="brand-api-palette-preview absolute inset-y-0 left-0 w-[49%] p-5"
                style={{
                  background: `linear-gradient(180deg, ${brand.primary}, ${brand.deep})`,
                }}
              >
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-md text-current"
                  style={{
                    backgroundColor: brand.iconBg,
                    color: brand.mark === "hub" ? "#FFFFFF" : brand.primary,
                  }}
                >
                  <ColorBrandMark brand={brand} />
                </div>

                <div className="mt-5 space-y-3">
                  {[112, 72, 96].map((width) => (
                    <div
                      key={width}
                      className="h-3 rounded-full"
                      style={{ width, backgroundColor: brand.line }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border-subtle bg-bg-surface-1">
            <div className="p-6 pb-8">
              <p className="mb-4 text-[13px] font-black uppercase text-accent-volt">Fonts</p>
              <h2 className="text-[25px] font-black leading-[1.25] text-text-100">
                From taglines to
                <br />
                headlines
              </h2>
            </div>

            <div className="relative h-[192px] overflow-hidden border-t border-border-interactive bg-[#1C1D1F] p-5">
              <div className="absolute left-5 top-8">
                <div className="flex h-14 w-14 items-center justify-center rounded-md bg-black text-white">
                  <span className="text-2xl font-black">A</span>
                </div>
                <div className="mt-3 text-xl font-black text-text-100/45">Auth0</div>
                <div className="text-xs font-semibold text-text-40">auth0.com</div>
              </div>

              <div className="absolute left-[35%] top-0 h-full w-[78%] rounded-tl-2xl border border-border-subtle bg-bg-surface-2/80 p-5 shadow-2xl">
                <p className="mb-4 text-sm font-medium text-text-70">Fonts</p>
                <div className="flex gap-3">
                  {["Aa", "Aa", "Aa"].map((font, index) => (
                    <div
                      key={index}
                      className={`flex h-14 w-14 items-center justify-center rounded-md border text-xl font-black ${
                        index === 0
                          ? "border-syntax-blue bg-bg-surface-1 text-text-100 shadow-[0_0_24px_rgba(96,165,250,0.22)]"
                          : "border-border-subtle bg-bg-page/35 text-text-40"
                      }`}
                    >
                      {font}
                    </div>
                  ))}
                </div>
                <p className="mt-7 text-[21px] font-black text-text-100/20">Space Grotesk - Bold</p>
              </div>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bg-surface-1 to-transparent" />
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border-subtle bg-bg-surface-1">
            <div className="p-6 pb-8">
              <p className="mb-4 text-[13px] font-black uppercase text-accent-volt">Images</p>
              <h2 className="text-[25px] font-black leading-[1.25] text-text-100">
                Paint a thousand words
                <br />
                with images
              </h2>
            </div>

            <div className="relative h-[192px] overflow-hidden px-5 pb-5">
              <div className="grid h-full grid-cols-3 grid-rows-2 gap-2">
                {imageTiles.map((tile, index) => (
                  <div key={index} className={`rounded-md ${tile.className}`} />
                ))}
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bg-surface-1 to-transparent" />
            </div>
          </div>
        </div>

        <WorkflowPanel />
      </div>
    </section>
  );
}
