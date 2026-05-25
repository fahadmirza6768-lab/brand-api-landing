import dynamic from "next/dynamic";
import { Hero } from "../components/Hero";
import { ProblemSection } from "../components/ProblemSection";
import { SocialProof } from "../components/SocialProof";

function SectionFallback({ label }: { label: string }) {
  return (
    <section
      className="px-4 sm:px-6 py-20"
      aria-label={`${label} loading`}
      aria-busy="true"
    >
      <div className="mx-auto max-w-[1160px] rounded-2xl border border-border bg-card/70 p-8">
        <div className="h-4 w-36 animate-pulse rounded bg-muted" />
        <div className="mt-6 h-8 w-full max-w-md animate-pulse rounded bg-muted" />
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="h-28 animate-pulse rounded-xl bg-muted/70" />
          <div className="h-28 animate-pulse rounded-xl bg-muted/70" />
          <div className="h-28 animate-pulse rounded-xl bg-muted/70" />
        </div>
      </div>
    </section>
  );
}

const BrandDataPlatform = dynamic(
  () =>
    import("../components/BrandDataPlatform").then(
      (mod) => mod.BrandDataPlatform
    ),
  { loading: () => <SectionFallback label="Brand data platform" /> }
);
const FeaturedBrands = dynamic(
  () => import("../components/FeaturedBrands").then((mod) => mod.FeaturedBrands),
  { loading: () => <SectionFallback label="Featured brands" /> }
);
const LiveDemo = dynamic(
  () => import("../components/LiveDemo").then((mod) => mod.LiveDemo),
  { loading: () => <SectionFallback label="Live demo" /> }
);
const DashboardPreview = dynamic(
  () =>
    import("../components/DashboardPreview").then(
      (mod) => mod.DashboardPreview
    ),
  { loading: () => <SectionFallback label="Dashboard preview" /> }
);
const HowItWorks = dynamic(
  () => import("../components/HowItWorks").then((mod) => mod.HowItWorks),
  { loading: () => <SectionFallback label="How it works" /> }
);
const StatsSection = dynamic(
  () => import("../components/StatsSection").then((mod) => mod.StatsSection),
  { loading: () => <SectionFallback label="Stats" /> }
);
const TrustSignals = dynamic(
  () => import("../components/TrustSignals").then((mod) => mod.TrustSignals),
  { loading: () => <SectionFallback label="Trust signals" /> }
);
const TestimonialSection = dynamic(
  () =>
    import("../components/TestimonialSection").then(
      (mod) => mod.TestimonialSection
    ),
  { loading: () => <SectionFallback label="Testimonials" /> }
);
const Newsletter = dynamic(
  () => import("../components/Newsletter").then((mod) => mod.Newsletter),
  { loading: () => <SectionFallback label="Newsletter" /> }
);
const FinalCTA = dynamic(
  () => import("../components/FinalCTA").then((mod) => mod.FinalCTA),
  { loading: () => <SectionFallback label="Final call to action" /> }
);

export default function Home() {
  return (
    <main>
      <Hero />
      <SocialProof />
      <ProblemSection />
      <BrandDataPlatform />
      <FeaturedBrands />
      <LiveDemo />
      <DashboardPreview />
      <HowItWorks />
      <StatsSection />
      <TrustSignals />
      <TestimonialSection />
      <Newsletter />
      <FinalCTA />
    </main>
  );
}
