import { ArrowRight, GitBranch, Smile, Sparkles, WandSparkles } from "lucide-react";

const storyBenefits = [
  {
    icon: GitBranch,
    title: "Speed up time to value",
    text: "Typeform delivers a faster time to value by using the Brand API along with artificial intelligence",
  },
  {
    icon: WandSparkles,
    title: "Pre-fill the essentials",
    text: "Typeform automatically presets key fields on their onboarding like the brand's description.",
  },
  {
    icon: Smile,
    title: "Create delight",
    text: "By providing auto-branded templates that are ready to use right away.",
  },
] as const;

function TypeformMockup() {
  return (
    <div className="overflow-hidden rounded-lg bg-[#D98AB8] p-0 sm:pt-8 sm:pr-8 sm:pb-0">
      <div className="relative min-h-[420px] overflow-hidden bg-[#F8F8F6] lg:min-h-[540px]">
        <div className="absolute left-1/2 top-1/2 w-[min(520px,82%)] -translate-x-1/2 -translate-y-1/2">
          <h3 className="mb-8 text-center text-[22px] font-medium text-[#4B4B4B]">
            Create a new typeform
          </h3>

          <div className="mx-auto grid max-w-[430px] grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="rounded-md border border-[#E7E1DF] bg-white p-6 shadow-[0_10px_30px_rgba(20,20,20,0.04)]">
              <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center text-[#2D72D9]">
                <span className="relative h-20 w-20">
                  <span className="absolute left-1/2 top-0 h-full w-2 -translate-x-1/2 rounded-full bg-current" />
                  <span className="absolute left-0 top-1/2 h-2 w-full -translate-y-1/2 rounded-full bg-current" />
                </span>
              </div>
              <p className="text-[20px] font-medium text-[#3B3B3B]">Start from scratch</p>
              <p className="mt-3 text-[13px] leading-5 text-[#8A817C]">
                Jump right in and build something beautiful
              </p>
              <p className="mt-2 text-[13px] text-[#8A817C]">
                Or <span className="underline">import your questions</span>
              </p>
            </div>

            <div className="relative rounded-md border border-[#E7E1DF] bg-white p-6 shadow-[0_10px_30px_rgba(20,20,20,0.04)]">
              <span className="absolute right-3 top-3 rounded-full bg-[#F0DDF8] px-2 py-0.5 text-[11px] font-black text-[#8C4CC9]">
                BETA
              </span>
              <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center text-[#6730C4]">
                <Sparkles className="h-16 w-16 fill-current" strokeWidth={1.8} />
              </div>
              <p className="text-[20px] font-medium text-[#3B3B3B]">Create with AI</p>
              <p className="mt-3 text-[13px] leading-5 text-[#8A817C]">
                Save time and create forms faster. Let AI handle the first draft
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="absolute bottom-5 right-5 rounded bg-[#292929] px-4 py-2 text-[12px] font-medium text-white shadow-xl"
        >
          Generate my typeform
        </button>
      </div>
    </div>
  );
}

export function BrandApiSuccessStorySection() {
  return (
    <section className="bg-bg-page px-4 py-16 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-[1160px]">
        <p className="mb-4 text-[14px] font-black uppercase tracking-wide text-accent-volt">
          Typeform's success story
        </p>
        <h2 className="max-w-[980px] text-[40px] font-black leading-[1.25] text-text-100 sm:text-[52px] lg:text-[56px]">
          How Typeform saw a 5% lift in conversion by transforming their onboarding
        </h2>

        <div className="mt-12">
          <TypeformMockup />
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {storyBenefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className="rounded-lg border border-border-interactive bg-bg-surface-1 p-6"
              >
                <div className="flex gap-5">
                  <Icon className="mt-1 h-5 w-5 shrink-0 text-text-100" />
                  <div>
                    <h3 className="text-[17px] font-black text-text-100">{benefit.title}</h3>
                    <p className="mt-3 text-[16px] leading-7 text-text-70">{benefit.text}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-14 flex justify-center">
          <a
            href="/blog"
            className="inline-flex h-11 items-center gap-4 rounded-full border border-border-interactive bg-bg-surface-2 px-6 text-[14px] font-black text-text-100 transition-colors duration-150 hover:border-accent-volt/70"
          >
            Read more about Typeform's story
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
