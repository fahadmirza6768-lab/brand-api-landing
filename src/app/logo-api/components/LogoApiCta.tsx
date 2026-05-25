export function LogoApiCta() {
  return (
    <section className="py-24 sm:py-40">
      <div className="mx-auto max-w-[1160px] px-4 text-center sm:px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-6 text-4xl font-black tracking-tight sm:mb-8 sm:text-5xl md:text-7xl">
            Ready to ship?
          </h2>
          <p className="mb-10 text-base leading-7 text-text-70 sm:mb-12 sm:text-xl">
            Use the same endpoint in production to resolve brand names into live logo and company
            data.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-6">
            <button className="rounded-2xl bg-syntax-blue px-6 py-4 text-base font-black text-primary-foreground shadow-[0_0_50px_color-mix(in_srgb,var(--syntax-blue)_30%,transparent)] transition-transform duration-150 hover:scale-[1.05] sm:px-12 sm:py-5 sm:text-lg">
              Create Free Account
            </button>
            <a
              href="http://localhost:3300"
              className="rounded-2xl border border-border bg-muted px-6 py-4 text-base font-bold backdrop-blur-sm transition-colors duration-150 hover:bg-accent sm:px-12 sm:py-5 sm:text-lg"
            >
              View Documentation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
