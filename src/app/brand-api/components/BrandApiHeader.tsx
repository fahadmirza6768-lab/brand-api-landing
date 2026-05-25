import Link from "next/link";
import { DASHBOARD_URL } from "@/lib/site";

export function BrandApiHeader() {
  return (
    <div className="mx-auto max-w-[760px] text-center">
      <h1
        className="text-left text-[36px] font-black leading-[1.16] text-text-100 sm:text-center sm:text-[52px] md:text-[56px]"
        style={{
          fontFamily: "var(--font-geist)",
          textShadow: "0 0 22px color-mix(in srgb, var(--foreground) 24%, transparent)",
        }}
      >
        Brand data for
        <br />
        B2B Personalization
      </h1>

      <p className="mx-auto mt-6 max-w-[560px] text-left text-[16px] leading-7 text-text-70 sm:text-center sm:text-[20px] sm:leading-8">
        Brand API enables developers to personalize their customer journey by building unique
        branded experiences.
      </p>

      <div className="mt-9 flex flex-wrap flex-col sm:flex-row items-center justify-center gap-4">
        <a
          href={DASHBOARD_URL}
          className="inline-flex w-full sm:w-fit justify-center h-10 items-center gap-2 rounded-full bg-primary px-5 text-[16px] font-bold text-primary-foreground transition-colors duration-150 hover:brightness-110"
          style={{ fontFamily: "var(--font-geist)" }}
        >
          Get API key
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-primary-foreground/15 text-[12px] font-black text-primary-foreground">
            R
          </span>
        </a>

        <Link
          href="/pricing"
          className="inline-flex w-full sm:w-fit h-10 items-center justify-center rounded-full border-2 border-border-interactive px-6 text-[16px] font-bold text-text-100 transition-colors duration-150 hover:border-accent-volt/70"
          style={{ fontFamily: "var(--font-geist)" }}
        >
          Contact sales
        </Link>
      </div>
    </div>
  );
}
