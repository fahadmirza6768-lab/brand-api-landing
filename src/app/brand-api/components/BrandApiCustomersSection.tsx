import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

const customerLogos = [
  { name: "Biteable", variant: "biteable" },
  { name: "visme", variant: "visme" },
  { name: "TREMENDOUS", variant: "tremendous" },
  { name: "yodlee", variant: "yodlee" },
  { name: "Accel", variant: "accel" },
  { name: "MORNINGSTAR", variant: "morningstar" },
  { name: "Pitch", variant: "pitch" },
  { name: "PROMO", variant: "promo" },
] as const;

type LogoVariant = (typeof customerLogos)[number]["variant"];

function CustomerLogo({ name, variant }: { name: string; variant: LogoVariant }) {
  if (variant === "biteable") {
    return (
      <span className="inline-flex items-center gap-1.5 text-[20px] font-black tracking-[-0.04em] text-text-100">
        <span className="h-6 w-4 rounded-b-full rounded-tr-full bg-current" />
        {name}
      </span>
    );
  }

  if (variant === "visme") {
    return (
      <span className="inline-flex items-center gap-2 text-[21px] font-medium tracking-[0.08em] text-text-100">
        <span className="relative h-5 w-7">
          <span className="absolute left-0 top-2 h-3 w-6 -rotate-12 rounded-full bg-current" />
          <span className="absolute left-3 top-0 h-2.5 w-3 rounded-full bg-current" />
        </span>
        {name}
      </span>
    );
  }

  if (variant === "tremendous") {
    return <span className="text-[17px] font-black tracking-[0.04em] text-text-100">{name}</span>;
  }

  if (variant === "yodlee") {
    return <span className="text-[23px] font-black tracking-[-0.08em] text-text-100">{name}</span>;
  }

  if (variant === "accel") {
    return <span className="text-[27px] font-medium tracking-[-0.08em] text-text-100">{name}</span>;
  }

  if (variant === "morningstar") {
    return (
      <span className="text-[24px] font-light uppercase tracking-[-0.16em] text-text-100">
        {name}
      </span>
    );
  }

  if (variant === "pitch") {
    return <span className="text-[28px] font-black tracking-[-0.08em] text-text-100">{name}</span>;
  }

  return (
    <span className="inline-flex items-center gap-2 text-[17px] font-black tracking-[0.08em] text-text-100">
      <Play className="h-6 w-6 fill-current" strokeWidth={2.8} />
      {name}
    </span>
  );
}

export function BrandApiCustomersSection() {
  return (
    <section className="group relative bg-bg-page px-4 py-20 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-[1040px]">
        <h2 className="mx-auto max-w-[760px] text-center text-[24px] font-black leading-[1.28] text-text-100 sm:text-[26px]">
          Powering the world's best companies.
          <br />
          From next-gen startups to established enterprises.
        </h2>

        <div className="relative mt-16">
          <div className="grid grid-cols-2 items-center gap-x-10 gap-y-16 transition-[filter,opacity] duration-150 group-hover:blur-[7px] group-hover:opacity-35 md:grid-cols-4">
            {customerLogos.map((logo) => (
              <div
                key={logo.name}
                className="flex h-10 items-center justify-center"
                aria-label={logo.name}
              >
                <CustomerLogo name={logo.name} variant={logo.variant} />
              </div>
            ))}
          </div>

          <Link
            href="/blog"
            className="absolute left-1/2 top-1/2 inline-flex h-11 -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-full border border-border-interactive bg-bg-surface-2/90 px-6 text-[14px] font-black text-text-100 opacity-0 shadow-2xl backdrop-blur-xl transition-opacity duration-150 hover:border-accent-volt/60 group-hover:opacity-100"
          >
            Discover customer stories
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
