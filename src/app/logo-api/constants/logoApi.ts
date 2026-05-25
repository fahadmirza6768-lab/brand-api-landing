import {
  Globe,
  Moon,
  Palette,
  Scaling,
  Sun,
  type LucideIcon,
} from "lucide-react";

export type LogoVariantId = "icon" | "symbol" | "logo";
export type LogoThemeId = "light" | "dark";
export type LogoFormatId = "auto" | "png" | "svg";

export const LOGO_VARIANTS: Array<{
  id: LogoVariantId;
  label: string;
  desc: string;
}> = [
  { id: "icon", label: "Icon", desc: "Square avatar" },
  { id: "symbol", label: "Symbol", desc: "Logo without text" },
  { id: "logo", label: "Full Logo", desc: "Wordmark + Symbol" },
];

export const LOGO_THEMES: Array<{
  id: LogoThemeId;
  label: string;
  icon: LucideIcon;
}> = [
  { id: "light", label: "Light", icon: Sun },
  { id: "dark", label: "Dark", icon: Moon },
];

export const LOGO_FORMATS: Array<{
  id: LogoFormatId;
  label: string;
}> = [
  { id: "auto", label: "Auto (WebP)" },
  { id: "png", label: "PNG" },
  { id: "svg", label: "SVG" },
];

export const LOGO_API_BENEFITS: Array<{
  title: string;
  desc: string;
  icon: LucideIcon;
}> = [
  {
    title: "Live Brand Resolution",
    desc: "Search by name, resolve the relevant domain, then fetch the full brand profile from your API.",
    icon: Scaling,
  },
  {
    title: "Logo Variants",
    desc: "The preview prefers matching icon, symbol, logo, theme, and format assets when the response includes them.",
    icon: Palette,
  },
  {
    title: "API-First Output",
    desc: "The displayed logo, colors, category, and description come from Brand Fetch instead of local mock data.",
    icon: Globe,
  },
];
